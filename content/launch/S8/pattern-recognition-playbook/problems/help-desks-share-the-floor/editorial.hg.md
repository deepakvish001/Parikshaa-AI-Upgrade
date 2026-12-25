## Samasya

**Jab har cell sabse paas wali desk ko jaata hai, to sabse zyada cells wali desk batao.**

```text
Input   Output
1 5     1 3
D...D
```

`D...D` ka beech wala cell dono desks se 2 steps door hai aur desk 1 ko jaata hai, to desk 1 ke 3 cells hain.

## Samasya samjho

- Desks ko number grid ko row dar row padh kar milte hain.
- Deewarein raasta rokti hain, to seedhi doori chalne ki doori nahi hoti.
- Desk ka apna cell usi ka gina jaata hai.

> **Note:** Jin khule cells tak koi desk nahi pahunchti, wo kisi ke nahi gine jaate.

## Hal tak pahuncho

### Example 1: ek deewar ke aas-paas do desks

Rows `D.#` aur `..D` lo. Desk 1 upar left me hai aur desk 2 neeche right me. Pehle step me desk 1 apne right wala aur neeche wala cell leti hai. Neeche beech wala cell desk 1 se 2 steps door hai par desk 2 se sirf 1, to desk 2 use usi pehle step me le leti hai.

**Kyun ye example?** Isse dikhta hai ki pehle steps ki ginti faisla karti hai, desk number sirf tie todta hai.

### Brute force

Har desk se poora floor ek baar search karo aur har cell ka best rakho. 160000 cells par hazaaron desks ke saath ye billions steps hain.

### Optimal

Socho ki saari desks step 0 par ek saath shuru hoti hain. Unhe number ke kram me ek queue me daalo. Queue se nikla cell apna owner har khule bagal wale cell ko deta hai jiska owner nahi hai. Queue step 1 ke saare cells step 2 se pehle chalati hai, aur ek step ke andar chhote number pehle aate hain. Isliye cell par pehla daava hi sahi hota hai, aur har cell queue me ek hi baar aata hai.

## Code likho

Input padho, `busiestDesk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:help-desks-share-the-floor-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: ek desk ka poora flood khatam karke tab agli desk shuru karna.

**Kai shuruaati points aur har jagah ka nearest chahiye: sabko shuru me hi queue me daal do.**
