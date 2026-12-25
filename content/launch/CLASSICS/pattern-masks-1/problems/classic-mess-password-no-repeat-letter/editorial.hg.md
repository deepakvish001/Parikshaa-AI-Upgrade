## Samasya

**Chune hue words ko jodne par bina dohraye letter wali sabse badi length batao.**

```text
Input               Output
4                   10
dal roti chai bun
```

dal se d, a, l milte hain. roti se r, o, t, i aur bun se b, u, n. Dason letters alag hain, aur chai jodne par a ya i dohraata.

## Samasya samjho

- Har word poora liya jata hai ya bilkul nahi.
- `kheer` jaisa word jo letter dohraata hai, kabhi nahi liya ja sakta.
- Kuch na liya ja sake to jawab `0` hai.

> **Note:** Jodne ka kram text badalta hai par length nahi, isliye sirf chune hue words ka set maayne rakhta hai.

## Hal tak pahuncho

### Example 1: ek lamba word jo do chhote words ko rok deta hai

Words abcde, abcf aur defg lo. Sabse lamba abcde dono se letters share karta hai aur 5 deta hai. abcf aur defg me f common hai, to wo jud nahi sakte. Phir bhi abcde best hai, 5 ke saath.

**Kyun ye example?** Isse dikhta hai ki sabse lamba word hamesha jawab me nahi hota, aur har takraav check karna padta hai.

### Brute force

20 words ka har chunaav try karo, chune words jodo aur text check karo. Ye karib das laakh texts hain, har ek letter dar letter banta hai. Har kram me bhi try karo to 20! orders ho jate hain, bahut zyada.

### Optimal

Bina dohraav wale har word ko 26-bit mask banao. Do words saath reh sakte hain jab unke masks me koi bit common na ho. Khali mask wali list se shuru karo. Har word ko list ke har us mask se jodo jisse wo takraata nahi, aur natije list me daalo. Mask me bits ki ginti hi length hai. Masks zyada se zyada 2^20 hain.

## Code likho

Input padho, `longestPassword` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-password-no-repea-run]]

Time complexity O(2^n) hai aur extra space O(2^n) hai.

Aam galti: sabse lamba word pehle wala greedy lena. Lamba word do aise words rok sakta hai jo milkar zyada letters dete hain.

**Jab rule ye ho ki kaun se letters use hue, to ek integer poora state rakh leta hai.**
