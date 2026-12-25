## Samasya

**Sabse pehla din batao jis tak saare features live ho sakein, jab har din ke testing ghante hafte me repeat hote hain aur kram ka niyam hai.**

```text
Input           Output
3 1             2
5 5 5 5 5 0 0
3 2 4
1 3
```

Features 1 aur 2 ko 5 ghante chahiye aur wo din 1 par aa jaate hain. Feature 3 ko 4 aur chahiye, wo din 2 par jaata hai.

## Samasya samjho

- Feature kabhi do dino me nahi bantta.
- Zaroori feature usi din live ho sakta hai, bas pehle.
- Kuch dino par 0 ghante hain, aur bada feature kai din ruk sakta hai.

> **Note:** Sirf kram chunna kaafi hai: tay kram me har feature ko pehle fit hone wale din par rakhna best hai.

## Hal tak pahuncho

### Example 1: ek chhota hafta

Dino ke ghante 7, 4, 7 hain aur features ko 4, 3, 3 aur 4 ghante chahiye. Din 1 par 4 aur 3. Din 2 par 3. Din 3 par aakhri 4. Jo plan din 1 par sirf 4 le, wo baad me khatam hoga.

**Kyun ye example?** Din ke bache ghante waste hote hain, isliye kaun se features ek din share karte hain ye maayne rakhta hai.

### Brute force

Saare valid kram try karo aur har ek ko din din bharo. 18 features par ye lagbhag 18! kram hain.

### Optimal

Features ka ek set release karne ke baad chhote aakhri din wala plan behtar hai, aur same din par kam use hue ghante wala, kyunki doosra plan aage jo kar sakta hai, ye bhi kar sakta hai. Isliye har set par ek pair rakho. Har set me koi bhi aisa feature jodo jiski zaroorat uske andar ho. Bache ghanton me fit ho to usi din raho; warna agle us din par jao jisme utne ghante hon.

## Code likho

Input padho, `releaseDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-feature-live-weekly-test-run]]

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: sirf din rakhna, ya har din ko sabse bade feature se greedy bharna.

**Jab sirf aakhri din khula ho, to set ko bas (day, used) yaad rakhna hai.**
