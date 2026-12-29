## Samasya

**Kisi aur ghadi par padhe time ke liye batao ki wo gateway ki ghadi par cut-off se pehle tha ya nahi, aur tabhi jab logs ise sabit karein.**

```text
Input
1
{"messages": [{"from": "gateway", "to": "link", "sent": 1000, "got": 990}, {"from": "link", "to": "gateway", "sent": 1010, "got": 1026}], "asked": [{"machine": "link", "at": 1983}, {"machine": "link", "at": 1995}], "cutoff": 2000}

Output
{"offsets": {"link": [-16, -10]}, "verdicts": ["before", "not before"]}
```

Offset -16 se -10 tak hai. Isliye 1983 1993 se 1999 par tha, poora 2000 se pehle, aur 1995 2005 se 2011 par, poora uske baad.

## Samasya samjho

- Ghadi ka time minus offset gateway ka time hai.
- Sabse tang limits sabse tez messages se aati hain.
- Akeli ek limit bhi do mein se ek verdict tay kar sakti hai.

> **Note:** Jo ghadi dheere-dheere khisakti hai ya bahut thodi badli gayi, wo isse nahi dikhti. Report mein verdict ke saath limits bhi likho.

## Hal tak pahuncho

### Example 1: ek link jo aage chalta hai

Link ko gaye messages zyada se zyada 30 aur zyada se zyada 12 dete hain, isliye 12 chalta hai. Wapas wala kam se kam 7 deta hai. Cut-off 1000 hai. 1006 zyada se zyada 999 par tha: before. 1012 jaldi se jaldi 1000 par tha: not before. 1009 ke liye koi nahi keh sakta.

**Kyun ye example?** Kuch milliseconds door ke teen times ko teen alag jawab milte hain.

### Brute force

Har sawaal ke liye machine ke saare messages dhoondo, limits sort karo, aur sabse chhota aur sabse bada offset aazmao. Sahi hai, par wahi limits baar-baar nikalti hain.

### Optimal

Ek pass har machine ke liye do numbers rakhta hai: use gaye messages ka sabse chhota `got - sent`, aur usse aaye messages ka sabse bada `sent - got`. Agar wo ek doosre ko paar karein, to ghadi badli gayi. Warna lowest offset sabse der wala mumkin pal deta hai aur "before" sabit karta hai, aur highest sabse pehle wala pal deta hai aur "not before" sabit karta hai.

## Code likho

Input padho, `judge_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) per case hai aur extra space O(m) hai.

Aam galti: Limits ke beech ko sach maan lena. Sunne mein exact lagta hai, aur paise ke jhagde ka faisla andaaze se karta hai.

**"Logs nahi bata sakte" ek imaandaar jawab hai, aur kabhi-kabhi wahi sahi hai.**
