## Samasya

**Aise `k` notes chuno jo question se milte hon aur ek doosre ko dohrayen nahi.**

```text
Input       Output
1           0 2 1
5 2 3 0.5   0.400000 0.300000 -0.100000
1 0
4 3
8 6
3 -4
0 5
-1 0
```

Note 1 asal mein note 0 hai, bas numbers double hain. Note 0 lene ke baad uska echo 1 hai, aur note 2, jiska fit kam hai par kuch dohrata nahi, pehle aata hai.

## Samasya samjho

- Likeness ek cosine hai, isliye vector ke size se farq nahi padta.
- Echo sabse paas wale liye gaye note ko dekhta hai, average ko nahi.
- Echo kabhi negative nahi hota, aur zero vector kisi jaisa nahi hota.

> **Note:** `lam` 1 ho to ye seedha search hai. `lam` 0 ho to question ka asar nahi, sirf alag hona ginta hai.

## Hal tak pahuncho

### Example 1: teen handouts

Maano fits 0.9, 0.88 aur 0.5 hain, notes 0 aur 1 ki likeness 0.95 hai, note 2 ki dono se 0.1, aur `lam` 0.5 hai. Note 0 pehle jaata hai, value 0.45. Ab note 1 ke paas 0.44 − 0.475 = −0.035 hai aur note 2 ke paas 0.25 − 0.05 = 0.2. Note 2 liya jaata hai.

**Kyun ye example?** Doosra sabse achha fit ek kamzor note se haar jaata hai, aur yahi maksad hai.

### Brute force

Har pick ke liye har bache note ko har liye gaye note se compare karo. 3,000 notes aur 300 picks par ye lagbhag 130 million cosines hain.

### Optimal

Ek aur note lene se har echo mein sirf ek nayi likeness judti hai. Isliye echoes ka array rakho, 0 se shuru karo, aur har pick ke baad purane echo aur nayi likeness mein se badi value lo. Unit vectors ke saath saari nayi likeness ek matrix-vector product se milti hain.

## Code likho

Input padho, `pick_notes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k n d) hai aur extra space O(n d) hai.

Aam galti: Echo ko 0 ki jagah pehli likeness se shuru karna. Tab pehle pick se ulti taraf wale note ko alag hone ka inaam mil jaata hai.

**Ab tak ka sabse bada echo sambhal kar rakho; har pick ko sirf use update karna hai.**
