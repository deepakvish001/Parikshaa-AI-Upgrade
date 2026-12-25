## Samasya

**Har stand ke liye batao ki khabar wahan se shuru ho to sab marshals tak kitni jaldi pahunchti hai.**

```text
Input       Output
5           8 10 7 9 9
2 1 3 1 1
1 2
1 3
3 4
3 5
```

Sample 1 me stand 3 se sabse dheemi side stand 1 wali hai (3 minute aur), to use pehle call karte hain. Stand 3 ka kaam 3 minute chart aur 4, yaani 7 par khatam hota hai.

## Samasya samjho

- Ek marshal ek minute me ek hi call karta hai, par alag marshals saath-saath call karte hain.
- Jise kisi ko call nahi karna wo time nahi jodta.
- Jawab lagbhag 5 million se chhote rehte hain, to 32 bits kaafi hain.

> **Note:** Har start ka jawab alag hai, kyunki calls aur chart times dono ki direction badal jaati hai.

## Hal tak pahuncho

### Example 1: teen sides wala ek centre

`d = 1` wale marshal ki teen sides hain jinhe khabar milne ke baad 0, 4 aur 2 minute aur chahiye. Bade se chhote: 4, 2, 0. Calls khabar ke baad minute 2, 3 aur 4 par khatam hoti hain, to sides 6, 5 aur 4 par poori hoti hain. Uska kaam 1 + max(4+1, 2+2, 0+3) = 6 par khatam hota hai.

**Kyun ye example?** Calls ka order jawab badal deta hai, aur sabse dheemi side pehle jaati hai.

### Brute force

Har start se poora tree dobara solve karo. 50000 stands par ye lagbhag 2.5 billion steps hain.

### Optimal

Ek start ke liye stand ka time `d` plus sabse bada `t_i + i` hai, sides bade se chhote sort karke (galat order wali do calls badalne se kabhi nuksaan nahi). Bina side wale stand ka 0. Ise stand 1 se neeche se upar nikaalo. Phir upar se neeche chalo: har stand par parent wali side samet saari sides sort karo aur `t_i + i` ke prefix aur suffix maxima rakho. Jawab poore prefix se aata hai. Jagah `i` wale child ko hatao: pehle wala prefix waisa hi, baad wala suffix ek jagah aage aata hai, to 1 ghatta hai. Yahi us child ki parent side hai. O(n log n).

## Code likho

Input padho, `spreadTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:field-phones-news-from-any-sta-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ek side hatane ke baad suffix se 1 ghatana bhoolna, ya kisi ko call na karne wale marshal par chart time lagana.

**Rerooting me "ek ko chhod kar saare padosi" ek sorted list ka prefix aur suffix hai.**
