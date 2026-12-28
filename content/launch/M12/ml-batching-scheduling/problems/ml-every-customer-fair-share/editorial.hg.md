## Samasya

**Ek server ko simulate karo jo hamesha us waiting client ko leta hai jise ab tak sabse kam service mili, aur start times aur final counters batao.**

```text
Input     Output
1         0 4 10 7 16
5 2 1 2   13 11
0 0 2 1
0 0 1 1
0 0 2 2
1 1 1 1
1 2 2 1
```

Client 1 counter 0 ke saath aata hai aur 4 tak badhaya jaata hai, jo waiting mein sabse chhota hai. Uske baad dono apne counters ke hisaab se baari lete hain: client 0 ke starts 0, 4, 10 aur client 1 ke 7, 16.

## Samasya samjho

- Is pal tak ki arrivals chunaav se pehle aati hain.
- Jis client ki akeli request chal rahi hai, wo waiting nahi hai.
- Counter sirf tab badhaya jaata hai jab client wait karna shuru karta hai, aur kabhi neeche nahi jaata.

> **Note:** Asli servers ko answer ki length pata nahi hoti. Wo pehle padhne ki cost jodte hain aur phir har likhe token par thoda thoda.

## Hal tak pahuncho

### Example 1: ek client jo door tha

Counters A ke 20 aur B ke 24 hain, dono waiting. C counter 3 ke saath door tha aur cost 4 ki paanch requests bhejta hai. C 20 tak badhaya jaata hai. A pehle jaata hai (chhota number), 26 par pahunchta hai, phir C jaata hai, 24 par pahunchta hai, aur phir B.

**Kyun ye example?** Bina badhaye C apni paanchon requests pehle chala leta aur 23 par khatam karta.

### Brute force

Har event par waiting clients ke liye saari requests dekho. 30,000 requests ke saath ye lagbhag ek billion baar dekhna hai.

### Optimal

Dono niyam bas waiting clients ka sabse chhota counter maangte hain. Waiting client ka counter chune jaane tak nahi badalta, isliye har waiting client ki ek heap entry hamesha sahi hai. Use nikaalo, cost jodo, aur agar aur requests wait kar rahi hain to wapas daalo.

## Code likho

Input padho, `fair_turns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log m) hai aur extra space O(n + m) hai.

Aam galti: Saare clients mein sabse chhota counter lena. Khaali baithe clients ke counters bhi chhote hote hain, aur tab kisi ka counter kabhi nahi badhta.

**Service gino, sabse chhote ko do, aur kisi ko khaali time bachane mat do.**
