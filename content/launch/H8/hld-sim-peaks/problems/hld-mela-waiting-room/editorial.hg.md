## Samasya

**Bheed ko aisi raftaar se andar lo ki intezaar chhota rahe aur stalls khaali milein, aur sabse busy minute ke liye bas kaafi servers lo.**

```text
Input
2
{"arrivals": [3000, 1200, 600, 300], "stay": 3, "inside_calls": 40, "wait_calls": 4, "server_rpm": 12000, "wait_limit": 8, "inside_max": 2500, "price": 20, "budget": 160}
{"arrivals": [3000, 1200, 600, 300], "stay": 3, "inside_calls": 40, "wait_calls": 4, "server_rpm": 12000, "wait_limit": 4, "inside_max": 2000, "price": 20, "budget": 10000}

Output
{"admit": 437, "servers": 7}
wait:ok inside:ok servers:ok cost:ok
null
no design
```

Har minute 437 log andar lene se sabse lamba intezaar 8 minute rehta hai aur 7 servers lagte hain; 833 lene par 12 lagte.

## Samasya samjho

- Achanak ki bheed scaling ke liye bahut chhoti hoti hai: naya server ready hone tak stalls bik chuke hote hain.
- Waiting room ek oonchi leher ko lambi aur sapaat bana deta hai.
- Line muft nahi hai. Har khula page baar baar poochta hai ki number aaya ya nahi.

> **Note:** `servers` se line me kuch nahi badalta. Isliye rush har `admit` ke liye ek baar chalana hai, har jode ke liye nahi.

## Hal tak pahuncho

### Example 1: dono sire

Maan lo minute 0 me 2000 log aate hain aur agle 4 minutes me har baar 1000. `stay` 1 hai, andar wala har minute 30 calls karta hai aur line wala 10. `admit` 2000 ho to minute 0 me 60000 calls hain. `admit` 200 ho to line 5000 logon tak badhti hai, aur minute 4 me 56000 hain. `admit` 1000 ho to kisi minute me 40000 se zyada nahi.

**Kyun ye example?** Dheema sira line ka kharch deta hai aur tez sira andar ki bheed ka. Sabse sasti raftaar aksar beech me hoti hai, aur ye dono ki calls par nirbhar hai.

### Brute force

Dono numbers ka har joda aazmao. Ye 2000 guna 500, yaani das lakh rush hain, aur har ek me kai minutes.

### Optimal

Baari baari har `admit` lo. Uske saath rush chalao aur sabse lamba intezaar, andar ke sabse zyada log aur sabse bada load likho. Pehle do tikein to load sabse kam servers deta hai: ek server ke 80% se bhaag do aur upar round karo. Sabse chhoti fleet rakho aur ant me uska daam budget se milao.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(admit · minutes) hai aur extra space O(minutes) hai.

Aam galti: Wo sabse dheemi raftaar chunna jo intezaar ka vaada bas nibha de. Lagti samajhdaari hai, par isse line jitni lambi ho sakti hai utni ho jaati hai.

**Bheed ko bahar intezaar karwao, par intezaar ka apna kharch bhi gino.**
