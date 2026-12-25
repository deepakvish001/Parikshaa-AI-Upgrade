## Samasya

**Start order me wo pehli meeting dhoondho jiska time kisi pehle wali se common hai, aur dono ke number batao.**

```text
Input   Output
6       5 6
30 45
10 20
70 90
20 30
50 60
55 65
```

Kram hai meetings 2, 4, 1, 5, 6, 3. Pehli teen padosi jodiyan sirf chhooti hain ya beech me gap hai. Meeting 6 55 par shuru hoti hai jabki meeting 5 60 tak chalti hai.

## Samasya samjho

- Do meetings tabhi clash karti hain jab unka kuch time common ho. 30 par khatam aur 30 par shuru hona chalta hai.
- Jawab me diary ke number aate hain, sort ke baad wali jagah nahi.
- Barabar start wali meetings hamesha takraati hain, aur chhoti wali ka naam pehle aata hai.

> **Note:** Sirf start order ka pehla clash chahiye. Baad wale clash chhod do.

## Hal tak pahuncho

### Example 1: chaar meetings ulte seedhe kram me likhi hui

Meetings (40, 50), (5, 15), (15, 25), (20, 30) lo. Start order me ye 2, 3, 4, 1 hain. Meetings 2 aur 3 sirf 15 par chhooti hain, to theek hai. Meeting 4 20 par shuru hoti hai, par meeting 3 25 par khatam hoti hai. Jawab `3 4` hai.

**Kyun ye example?** Isme asli clash se pehle ek chhoone wali jodi hai, to galat sign wala check bahut jaldi ruk jaata hai.

### Brute force

Meetings ko start order me lo aur har ek ko pehle ki sabhi se milao. 50000 meetings aur koi clash na ho to ye ek billion se zyada comparisons hain.

### Optimal

Meeting numbers ko start, phir end, phir number se sort karo. Maano ab tak koi clash nahi mila. Tab pehle wali meetings ek ke baad ek hain, aur pichli meeting sabse baad me khatam hoti hai. Isliye nayi meeting kisi pehle wali se tabhi takraati hai jab uska start pichle end se chhota ho. Sort ke baad ek scan kaafi hai.

## Code likho

Input padho, `firstClash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-librarian-meetings-tha-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: comparison me `<=` likhna, jisse do sirf chhoone wali meetings jhootha clash ban jaati hain.

**Start se sort karo to pehla clash sirf padosiyon ke beech ho sakta hai.**
