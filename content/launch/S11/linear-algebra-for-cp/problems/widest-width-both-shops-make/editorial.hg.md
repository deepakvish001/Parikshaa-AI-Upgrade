## Samasya

**Wo sabse badi XOR value nikaalo jo pehli list se bhi bane aur doosri se bhi.**

```text
Input   Output
1       5
1 2
5
8 5
```

Pehli list 0 aur 5 banati hai. Doosri 0, 8, 5 aur 13. Sabse badi common value 5 hai.

## Samasya samjho

- Har workshop apna set khud chunta hai.
- Common value dono XOR spans me hoti hai.
- 0 hamesha common hai, to jawab hamesha hai.

> **Note:** Common values bhi ek span banati hain, par usme koi akela template ho ye zaroori nahi.

## Hal tak pahuncho

### Example 1: shared value, par koi shared template nahi

Pehli list 8 aur 3, doosri 11 aur 4 lo. Kisi list me doosri ka number nahi, phir bhi `8 ^ 3 = 11`. To 11 common hai.

**Kyun ye example?** Templates ya basis vectors ko ek ek milane se ye chhoot jaata.

### Brute force

Dono taraf ka har pattern list karo. 60 independent templates par `2^60`.

### Optimal

Dono lists ke liye ek basis rakho. Har rakha vector apne andar ki pehli list wali values ka XOR bhi rakhta hai; doosri list ki values hisse 0 se aati hain. Pehle pehli list daalo, phir doosri. Doosri list ki value zero ho jaaye to lagi pehli list wali values ka XOR lagi doosri list wali values ke barabar hai, to rakha hissa common hai. In hisson ka basis poora intersection span karta hai, kyunki inki ginti dimension formula se milti hai. Upar ke bit se maximum lo.

## Code likho

Input padho, `widestCommon` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:widest-width-both-shops-make-run]]

Time complexity O((x + y) · 60) hai aur extra space O(60) hai.

Aam galti: dono maximum me se chhota lena. Wo number doosri taraf ban hi na sake.

**Do spans ka intersection chahiye to unhe saath eliminate karo aur yaad rakho kaunsa hissa ek taraf se aaya.**
