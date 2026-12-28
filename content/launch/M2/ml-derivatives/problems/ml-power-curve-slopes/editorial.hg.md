## Samasya

**Powers ke sum ka exact slope bahut saare points par nikaalo.**

```text
Input                  Output
2                      -4.000000 2.000000 20.000000
4 3                    0.000000 0.000000
1.00 -4.00 0.00 2.00
0.00 1.00 -2.00
1 2
7.00
3.00 -1.00
```

Terms -4x aur 2x^3 ke slopes -4 aur 6x^2 hain. 0, 1 aur -2 par sums -4, 2 aur 20 hain. Shuru ka 1 kuch nahi jodta.

## Samasya samjho

- `coef[k]` power `k` ka hai, yaani array mein jagah hi power hai.
- Number `coef[0]` jawab ko kabhi nahi badalta.
- Beech mein 0 ka matlab hai ki wo power nahi hai; baad wale apni jagah par hi rehte hain.

> **Note:** Ye rule chhote step se mel khaata hai. $x^2$ ke liye step `h` se guess $2x + h$ milta hai, aur `h` ghat kar 0 ho to sirf $2x$ bachta hai.

## Hal tak pahuncho

### Example 1: teen terms ka curve

$5 - 2x + 3x^2$ ko x = 2 par lo. 5 se 0 milta hai. Term -2x se -2 milta hai. Term 3x^2 se 3 guna 2 guna 2 = 12 milta hai. Slope 0 - 2 + 12 = 10 hai.

**Kyun ye example?** Isme akela number, seedha x aur ek asli power hai, aur bas yahi saare cases hote hain.

### Brute force

Har point ke liye terms par chalo, har power baar baar multiply karke banao, aur jodo. 20,000 points aur 8 powers ke liye ye ek million se kaafi kam steps hain, isliye theek hai.

### Optimal

Rule purane numbers ko naye numbers `k * coef[k]` mein badalta hai, har ek ek kam power ke liye. Ab slope phir se powers ka sum hai. Sabse badi power se shuru karo: jo hai use `x` se multiply karo aur agla number jodo. Koi power alag se nahi banani padti, aur NumPy mein har step saare points par ek saath chalta hai.

## Code likho

Input padho, `power_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n) hai aur extra space O(m) hai.

Aam galti: Power ko neeche laana par use waisa hi chhod dena, jisse $x^3$ ka $3x^3$ ban jaata hai.

**Pehle power se multiply karo, phir power ek kam karo, har term ke liye.**
