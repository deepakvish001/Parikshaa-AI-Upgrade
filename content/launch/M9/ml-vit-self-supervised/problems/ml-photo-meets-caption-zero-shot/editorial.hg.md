## Samasya

**Har photo ko har caption se score karo, dono taraf ke loss ka mean lo, aur har photo ko sabse paas wali fasal ka naam do.**

```text
Input     Output
1         0.564190
2 2 2 2   0 1
0 10      0.580595 0.622805
0 1
3 4
0 2
4 3
0 1
1 0
3 4
0 5
-3 4
```

Photo 0 apni row ka `0.54` apne caption ko deti hai aur photo 1 `0.60`; captions bhi lagbhag wahi karte hain, isliye loss $\log 2$ se thoda kam hai, jo do mein se andaaza lagane ka loss hai.

## Samasya samjho

- Table ki rows photos hain, columns captions.
- Ek hi field ke saare pairs sahi hain, aur har ek ko barabar hissa milta hai.
- Cap $e^s$ par lagta hai, `s` par nahi.

> **Note:** Scale ko logarithm ki tarah seekha jaata hai taaki wo positive rahe. Cap use itna badhne se rokta hai ki softmax sab ya kuch nahi ban jaaye.

## Hal tak pahuncho

### Example 1: alag length ke do vaakya

Ek fasal ke vaakya (10, 0) aur (0, 1) hain. Seedha mean (5, 0.5) hai, lagbhag sirf pehla vaakya. Unit vectors (1, 0) aur (0, 1) hain, mean (0.5, 0.5), aur unit length ka banane par (0.71, 0.71).

**Kyun ye example?** Isse dikhta hai ki vectors do baar unit length ke kyon bante hain: ek baar taaki har vaakya ka ek vote ho, ek baar taaki har fasal ek hi tarah naapi jaaye.

### Brute force

Saare pairs aur har vector ke numbers par loop chalao. 300 pairs aur 32 numbers par har taraf lagbhag 3 million multiplications hain, plain Python mein dheema.

### Optimal

Saare vectors unit length ke banao. Ek product se table milti hai. Har row ka sabse bada score ghatao, phir exponentials ke sum ka log ghatao: yahi log-softmax hai aur kuch overflow nahi hota. Captions ke liye palti hui table par wahi karo. Sahi pairs ki table se weight do, jiski rows ka sum 1 hai. Naam ke liye photos aur fasal vectors par yahi steps lagao.

## Code likho

Input padho, `match_and_name` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N^2 D + N K D) hai aur extra space O(N^2 + N K) hai.

Aam galti: Pehle softmax aur baad mein uska log lena. Scale 10000 ho to share 0 ban jaata hai aur uska log minus infinity.

**Ek table, do baar padhi: photos ke liye rows mein, captions ke liye columns mein.**
