## Samasya

**Un saare frame paths ke chance jodo jo diye hue label padhe jaate hain, aur jod ka log return karo.**

```text
Input                     Output
1                         -0.826614
2 3 1 1
-0.6931 -1.3863 -1.3863
-1.3863 -0.6931 -1.3863
```

Path "0 1" sabse bhaari hai, 0.25, par "1 1" aur "1 0" bhi wahi padhe jaate hain, isliye wo bhi gine jaate hain: kul 0.4375.

## Samasya samjho

- Pehle jhund ek hote hain, uske baad silence hatte hain; kram zaroori hai.
- Lagataar do barabar awaazon ke beech silence chahiye.
- `L` awaazon aur `r` barabar padosiyon wale label ko `L + r` frames chahiye.

> **Note:** Minus sign ke saath yahi jod kai speech models ko train karne wala loss hai: kisi ko ye mark nahi karna padta ki kaunsi awaaz kahan shuru hoti hai.

## Hal tak pahuncho

### Example 1: do frames, label 1, saare chance barabar

Silence aur awaaz 1 dono ka chance dono frames mein 0.5 ho. Jagahein hain silence, 1, silence. Frame 1 ke baad unmein 0.5, 0.5, 0 hai. Frame 2 ke baad: 0.25, (0.5 + 0.5) · 0.5 = 0.5, aur 0.5 · 0.5 = 0.25. Aakhri do milkar 0.75 dete hain.

**Kyun ye example?** Poore 1 mein se sirf do silence wala path chhoota hai.

### Brute force

Saare K^T paths padhna lagbhag 10 frames par hi ruk jaata hai; ek second ki awaaz mein kahin zyada frames hain.

### Optimal

Ek hi frame ke baad ek hi jagah khade do paths ka aage ka raasta ek jaisa hai, isliye unke chance jode ja sakte hain. Row mein 2L + 1 jagahein hain. Har nayi value zyada se zyada teen purani values se jodti hai aur phir frame ka log chance leti hai. Sab kuch `np.logaddexp` se log mein rehta hai, aur jahan koi nahi pahunch sakta wahan minus infinity hai.

## Code likho

Input padho, `label_log_chance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · L) hai aur extra space O(L) hai.

Aam galti: Barabar awaazon ke beech silence chhodne dena. Tab path `1 1` label 1 1 ke liye gina jaata hai, jabki wo ek hi awaaz padha jaata hai.

**Un paths ko jodo jo ek jagah par hain, chahe unka itihaas alag ho.**
