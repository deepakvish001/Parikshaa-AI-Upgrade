## Samasya

**Jod aur guna ko ek chhota function do jo unke apne slope ka sahi hissa dono parents mein jode.**

```text
Input       Output
1           -10.000000 10.000000
2 2         4.000000 5.000000
5 -2
0 0
mul 0 1 1
add 0 0 3
```

Guna -2 aur 5 peeche bhejta hai. Entry ka khud se jod pehli entry ko 3 do baar bhejta hai, isliye uska ant 4 par hota hai aur doosri ka 5 par.

## Samasya samjho

- Slope ek rate hai: ye entry ek unit hile to aakhri result kitna hilta hai.
- `push` operation ke baad chalta hai, isliye use result ka slope bulaye jaane par padhna hai.
- Jo slopes pehle se the, wo jod mein bane rehte hain.

> **Note:** Peeche jaate waqt result ki value kabhi nahi chahiye, sirf uska slope aur parents ki values.

## Hal tak pahuncho

### Example 1: ek daam do jagah

Lo `x` = 4 aur `y` = 10. Result `x * y` ka slope 1 hai aur wo `x` ko 10 aur `y` ko 4 bhejta hai. Doosre result `x + x` ka slope 2 hai aur wo `x` ko 2 aur 2 bhejta hai. Ant mein `x` ke paas 14 hai aur `y` ke paas 4.

**Kyun ye example?** Isme dono rules dikhte hain aur ek entry bhi jise teen jagah se milta hai.

### Brute force

Har entry ke liye saare results mein wo jagah dhoondho jahan wo lagi hai. 50 entries aur 1,000 results par ye har case mein 50,000 baar dekhna hai, aur har naya operation usi loop mein likhna padta hai.

### Optimal

Jod mein parent ka ek unit zyada matlab result mein ek unit zyada, isliye hissa slope khud hai. Guna mein `a` ka ek unit zyada matlab result mein `b` zyada, isliye `a` ko slope times `b` milta hai, aur `b` ko slope times `a`. Ise operation ke andar ek function ki tarah likho. Wo `self`, `other` aur `out` ko yaad rakhta hai, aur do alag `+=` lines `x * x` ko sahi sambhalti hain.

## Code likho

Ek `Entry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Dono naye slopes pehle nikalna aur baad mein rakhna. `x * x` mein doosra rakhna pehle hisse ko phenk deta hai.

**Har operation sirf apna chhota rule jaanta hai, aur hamesha jodta hai.**
