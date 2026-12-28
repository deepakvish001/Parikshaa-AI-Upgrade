## Samasya

**Wo pehla fault batao jiska rule dono loss curves par fit hota hai, aur wo epoch jahan se wo shuru hota hai.**

```text
Input                      Output
3                          overfit 4
6 0.5 2                    blown 3
1.0 0.8 0.6 0.4 0.3 0.2    stuck 3
1.1 0.9 0.7 0.75 0.8 0.9
4 0.5 2
1.0 0.7 1.5 nan
1.1 0.8 1.2 nan
5 0.5 2
2.0 1.0 0.9 0.9 0.9
2.1 1.2 1.1 1.1 1.0
```

Case 1 mein validation epoch 3 par best hai, ant mein 10 percent se zyada upar hai, aur training abhi bhi gir raha hai, isliye epoch 4 se `overfit` hai.

## Samasya samjho

- Kram zaroori hai: jo run phat gaya, use baad ke numbers se nahi parkha jaata.
- `leak` sirf us stretch ko dekhta hai jo aakhri epoch ko chhooti hai.
- `stuck` matlab `wait` epochs se seedha, `short` matlab training jaldi rok di gayi.

> **Note:** Rules pehla andaaza hain, saboot nahi. Jaise dropout bhi training loss ko validation loss se upar utha deta hai.

## Hal tak pahuncho

### Example 1: ek hilta hua run

Training 3.0, 2.0, 2.1, 1.5, 1.49, `good` 1 aur `wait` 1. Ant se dekho to baad ke sabse kam losses 1.49, 1.49, 1.49, 1.49, koi nahi. Epoch 2 fail hai, kyunki 1.49, 1.98 se neeche hai. Epoch 4 pass hai, kyunki 1.49, 1.485 se neeche nahi hai. Uske baad ek epoch hai: `stuck 4`.

**Kyun ye example?** Epoch 3, epoch 2 se upar hai, phir bhi seekhna chalta raha; ye sirf baad ke saare epochs dekhne se pata chalta hai.

### Brute force

Rules ko shabd dar shabd padho. Har epoch ke liye pehle ka sabse kam loss dobara dhoondha jaata hai, aur plateau rule baad ke saare epochs dekhta hai. 40,000 epochs par ye 800 million nazar tak hai.

### Optimal

Aage se running minimum har epoch ke liye pehle ka sabse kam loss rakhta hai. Peeche se running minimum baad ka sabse kam loss rakhta hai. `leak` ki stretch us aakhri epoch ke theek baad shuru hoti hai jo condition todta hai. Phir har rule poore arrays ka ek comparison hai, isliye kaam kuch hi passes ka hai.

## Code likho

Input padho, `read_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(E) hai aur extra space O(E) hai.

Aam galti: Sirf padosi epoch se compare karna. Asli curves hilti hain, aur blow-up dheere dheere bhi chadh sakta hai.

**Epoch ko usse pehle ke best aur usse baad ke best se parkho, padosi se nahi.**
