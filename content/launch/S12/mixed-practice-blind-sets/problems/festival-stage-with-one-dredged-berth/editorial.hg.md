## Samasya

**Kam se kam do berths wale hisson par length guna doosri sabse chhoti gehraai ka sabse bada maan batao.**

```text
Input       Output
5           20
2 6 1 5 5
```

`2 6 1 5 5` me aakhri chaar berths ki doosri sabse chhoti gehraai 5 hai, jisse 20 milta hai.

## Samasya samjho

- Dredger sirf stage ke sabse uthle berth par lagane layak hai.
- Uske baad hisse ki doosri sabse chhoti gehraai ginti hai.
- Barabari se dikkat nahi: do barabar sabse chhoti gehraaiyan wahi value deti hain.

> **Note:** Aam largest-rectangle scan sabse chhoti bar dekhta hai; yahan doosri sabse chhoti dekhni padti hai.

## Hal tak pahuncho

### Example 1: ek uthle berth ko paar karna

Gehraaiyan `7 7 2 7` lo. Bina dredger best pehle do berths se 14 hai, chaaron se sirf 8. Gehraai 2 wale berth ko gehra karne se chaaron 7 par ginte hain, to score 28.

**Kyun ye example?** Ek uthla berth harbour ko do hisson me todta hai, aur dredger unhe jodta hai.

### Brute force

Har hissa lo aur uski doosri sabse chhoti gehraai nikaalo. 60000 berths par karib 1.8 billion hisse.

### Optimal

Wo berth tay karo jo doosra sabse chhota hai, barabari position se todo. Hisse me is order me usse pehle wala zyada se zyada ek berth ho sakta hai. To wo ek taraf doosre uthle berth se theek pehle khatam hota hai aur doosri taraf pehle se. Saare berths linked list me rakho aur order ke aakhri se pehle tak hatao. Hataate waqt sirf wo aur usse uthle bache hote hain, to uske padosi aur unke padosi hi wo chaar berths hain.

## Code likho

Input padho, `biggestStage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-stage-with-one-dredge-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono taraf ek saath uthle berth ko paar karna, yaani dredger do baar lagana.

**Ek exception chalta ho to har taraf ke do sabse paas chhote items rakho.**
