## Samasya

**Sabse zyada aam wali position aur uska total batao.**

```text
Input        Output
5            0 9
4 3 6 -1 5
```

Root 4 position 0 par hai. Child 3 -1 par aur 6 1 par. 5 wala fork 3 ka right child hai, to 0 par. 0 ka dher 9 hai.

## Samasya samjho

- Input me `-1` yaani daali nahi.
- Position depth nahi hai: alag unchaai ke forks ek position par ho sakte hain.
- Jawab me position, jo negative bhi ho sakti hai, aur total hai.

> **Note:** Tie ka niyam dhyan se padho. West-east se pehle tane se doori dekhi jaati hai.

## Hal tak pahuncho

### Example 1: ek side zigzag

`3 1 -1 -1 8` lo. Root 3 position 0 par, child 1 -1 par, aur uska right child 8 wapas 0 par. To 0 ka dher 11 aur -1 ka 1. Jawab 0 11.

**Kyun ye example?** Ye dikhata hai ki unchaai me door ke do fork ek hi dher me girte hain.

### Brute force

Door west se door east tak har position ke liye poora tree ghoomo aur wahan wale forks jodo. Aasaan hai, par tree lambi tirchhi line ho to quadratic.

### Optimal

Queue se tree par ek baar chalo aur har fork ke saath position le chalo: left ek kam, right ek zyada. Position wali map me aam jodo. Phir har dher dekho aur best rakho: pehle total, phir 0 se doori, phir chhoti position.

## Code likho

Input padho, `bestPile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:biggest-fruit-pile-under-old-t-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: west se east chalte hue pehla sabse bada dher rakh lena. Tie me tane ke paas wala jeetna chahiye.

**Har node ko column number do aur usse group karo.**
