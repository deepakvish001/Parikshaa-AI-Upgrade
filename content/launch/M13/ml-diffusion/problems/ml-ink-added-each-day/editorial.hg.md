## Samasya

**Noise judne ke har din ke baad tasveer kitni bachi hai ye nikaalo, aur wo pehla din jab share line se neeche jaaye.**

```text
Input           Output
1               4
4 0.1 0.4 0.5   0.900000 0.720000 0.504000 0.302400
```

Bachne wale hisse 0.9, 0.8, 0.7 aur 0.6 hain. Unke running products 0.9, 0.72, 0.504 aur 0.3024 hain, aur sirf aakhri 0.5 se kam hai.

## Samasya samjho

- Har din apna hissa bache hue mein se leta hai, pehli tasveer mein se nahi.
- Betas mein `first` aur `last` dono shaamil hain; ek hi din ho to sirf `first` lagta hai.
- Din 1 se shuru hote hain, isliye 0 ka matlab "kabhi nahi" ho sakta hai.

> **Note:** Betas ki is list ko noise schedule kehte hain. Kisi bhi din par seedha pahunchne ke liye sirf share chahiye, alag alag betas nahi.

## Hal tak pahuncho

### Example 1: do halke din aur ek tez din

Betas 0, 0.25 aur 0.5, line 0.4 par. Bachne wale hisse 1, 0.75 aur 0.5 hain. Shares 1, 0.75 aur 0.375 hain. Day 3 pehla din hai jo 0.4 se neeche hai.

**Kyun ye example?** Pehla din kuch nahi jodta, isliye dikhta hai ki share kuch der 1 par bhi reh sakta hai.

### Brute force

Har din ke liye day 1 se dobara multiply karo. 20,000 dinon par ye 200 million products hain, plain Python ke liye bahut dheema.

### Optimal

Kal ke share mein saare purane products pehle se hain, isliye aaj bas ek aur multiplication chahiye. `np.linspace` betas deta hai aur `np.cumprod` shares. Shares ko line se compare karo aur pehli true jagah mein 1 jodo. Koi jagah true na ho to jawab 0 hai.

## Code likho

Input padho, `picture_left` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T) hai aur extra space O(T) hai.

Aam galti: Aise array par `argmax` lagana jisme koi true nahi. Wo 0 deta hai, jo day 1 jaisa dikhta hai.

**Bachne wale hisse multiply hote hain, aur running product un sabko yaad rakhta hai.**
