## Samasya

**Regions, servers aur shayad CDN aise rakho ki teeno groups ko sabse kam daam me samay par jawab mile.**

```text
Input
2
{"groups": [{"visits": 60, "limit_ms": 180, "north": 10, "south": 60, "edge": 8}, {"visits": 30, "limit_ms": 180, "north": 60, "south": 10, "edge": 8}, {"visits": 10, "limit_ms": 300, "north": 70, "south": 80, "edge": 20}], "calls": 4, "files": 16, "server_rps": 500, "work_ms": 30, "file_trips": 3, "call_trips": 1, "home_trips": 2, "between_ms": 50, "server_price": 40, "region_price": 100, "cdn_price": 90, "budget": 280}
{"groups": [{"visits": 60, "limit_ms": 110, "north": 10, "south": 60, "edge": 8}, {"visits": 30, "limit_ms": 110, "north": 60, "south": 10, "edge": 8}, {"visits": 10, "limit_ms": 300, "north": 70, "south": 80, "edge": 20}], "calls": 4, "files": 16, "server_rps": 500, "work_ms": 30, "file_trips": 3, "call_trips": 1, "home_trips": 2, "between_ms": 50, "server_price": 40, "region_price": 100, "cdn_price": 90, "budget": 280}

Output
{"home": 0, "cdn": 1, "north": 2, "south": 0, "group_1": 0, "group_2": 0, "group_3": 0}
group_1:ok group_2:ok group_3:ok busy:ok cost:ok
null
no design
```

Zyadatar trips aur zyadatar load files ka hai, isliye CDN doosre region ke bina hi south ko paas le aata hai.

## Samasya samjho

- CDN file trips chhoti karta hai aur files ko servers se hata deta hai. Calls phir bhi safar karti hain.
- Doosra region har trip chhoti karta hai, ek ko chhod kar: booking home jaati hai.
- Region ka daam pehle server se pehle hi lag jaata hai.

> **Note:** Kisi group ko door wale region me bhejna sahi ho sakta hai, jab main database wahan ho.

## Hal tak pahuncho

### Example 1: doosra region jo dheema nikla

Maan lo ek group south se 10 ms aur north se 60 ms door hai, aur home north me hai. Page ko 2 round trips chahiye. South me ye 20 ms hai, plus home tak 50 ms ki 2 trips: 120. North bhejo to bhi 120 hai, aur doosre region ka paisa nahi lagta.

**Kyun ye example?** Paas wale region ne page par 100 ms jeete aur booking par saare haar diye. Poora raasta jodo, sirf pehla kadam nahi.

### Brute force

32 shapes, servers ki har jodi ke saath, ek case me 300000 se zyada design hain.

### Optimal

Bina size wale faisle pehle: home, CDN aur har group ka region. Ye sirf 32 shapes hain. Shape me har trip pata hai, isliye group ke limit me se jo bacha wo kaam ka samay hai. `work_ms / (1 - busy)` usme aana chahiye, aur isse region ka sabse zyada allowed `busy` milta hai, 70% se upar kabhi nahi. Region ka sabse sakht group faisla karta hai. Ek division se sabse kam servers nikal aate hain, aur zyada servers sirf mehenge hote. Sabse sasti shape rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(shapes · groups) hai aur extra space O(1) hai.

Aam galti: Region ko sirf ping se parakhna. Doosra region madad karega ya nahi, ye write ka raasta tay karta hai.

**CDN files ko paas laata hai, region calls ko, aur writes ko sirf home ka chunaav.**
