## Samasya

**Limit ke andar har chaabi ko uske taale se match karo, jab kuch taalon ki koi chaabi nahi.**

```text
Input         Output
3 4           4 1 3
20 50 10
50 30 10 20
```

Chaabiyon ke size 20, 50 aur 10, taale 4, 1 aur 3 par hain; taala 2 me kuch nahi lagta.

## Samasya samjho

- `ask(i, j)` sirf ek chaabi ko ek taale se compare karta hai.
- Har chaabi ka taala hai, par taale ki chaabi na ho sakti hai.
- Limit `(n + m)` guna ek logarithm ki tarah badhti hai.

> **Note:** Do chaabiyon ko compare kabhi nahi kar sakte, to ek taraf ko akele sort karna kaam nahi karta.

## Hal tak pahuncho

### Example 1: ek chhota bantwara

Chaabiyon ke size 4, 9, 6 aur taalon ke 6, 7, 4, 9 hain. Chaabi 3 (size 6) ko sab taalon me lagao: taala 1 lagta hai, taala 3 chhota hai, taale 2 aur 4 bade. Taala 1 batata hai ki chaabi 1 chhoti aur chaabi 2 badi hai. Har taraf ek chaabi match karni bachi.

**Kyun ye example?** 7 wala nakli taala bas badi taraf reh jaata hai aur kabhi dikkat nahi deta.

### Brute force

Har chaabi har taale me lagao. 20000 chaabi aur 40000 taalon par 800 million koshish, limit se bahut zyada.

### Optimal

Ek random chaabi chuno aur har bache taale me lagao. Isse uska taala milta hai aur baaki taale chhote aur bade me bant jaate hain. Mile hue taale ko har doosri chaabi ke saath lagakar chaabiyan bhi usi tarah baanto. Chhoti chaabiyan sirf chhote taalon me lag sakti hain, to har taraf akele solve karo. Bina chaabi wali taraf phenk do. Random chunav dono taraf ko average me balanced rakhta hai, to expected koshish lagbhag (n + m) log n hai, input kisi bhi order me ho.

## Code likho

Input padho, `matchKeys` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:keys-and-decoy-locks-vault-run]]

Time complexity O((n + m) log n) expected hai aur extra space O(n + m) hai.

Aam galti: pehli chaabi ko pivot lena, ya taale se shuru karna jo nakli ho sakta hai.

**Jab do sets sirf ek dusre se compare hote hain, to ek taraf ke partner se doosri taraf ko baanto.**
