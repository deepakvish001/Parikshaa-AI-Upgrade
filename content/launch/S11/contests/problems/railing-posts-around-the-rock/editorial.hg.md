## Samasya

**Pathreele hisson ke bahar zyada se zyada k khambe jodo taaki sabse bada gap jitna ho sake chhota ho.**

```text
Input   Output
2 1 1   6
0 10
4 7
```

Nishaan 5 chattan ke andar hai, to ek khambe se 5 ka gap nahi banta. 4 par khamba gaps 4 aur 6 deta hai.

## Samasya samjho

- Purane khambe apni jagah rehte hain.
- Hisse ke kinare sahi nishaan hain.
- `k` khambe saare gaps me bante hain.

> **Note:** Agar sabse chauda gap `D` ban sakta hai, to har bada gap bhi ban sakta hai.

## Hal tak pahuncho

### Example 1: ek hissa, 4 ka gap

Khambe 0 aur 11 par, chattan 3 se 9, D = 4. 0 se 4 par jump chattan me hai, to khamba 3 par. 3 se 7 bhi chattan me hai, aur 3 par lautne se koi taraqqi nahi. To kitne bhi khambe hon, D = 4 fail hai.

**Kyun ye example?** Isse dikhta hai ki D se lambe hisse ko zyada khambe bhi paar nahi karte.

### Brute force

D ko 1 se try karo aur har D ke liye metre-metre chalkar kam se kam khambe nikaalo. Ek billion tak ki positions par ye namumkin hai.

### Optimal

D par 1 aur sabse bade purane gap ke beech binary search karo. Ek D ke liye daayein chalo aur agla khamba hamesha D ke andar ke sabse door sahi nishaan par lagao: zyada daayein wala khamba aage kabhi zyada khambe nahi maangta. `cur + D` kisi hisse ke andar ho to wo nishaan hisse ka baayaan kinara hai. Hisson par pointer rakho, khambe gino, aur k + 1 par ruk jao.

## Code likho

Input padho, `smallestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:railing-posts-around-the-rock-run]]

Time complexity O((n + z + k) · log V), V is the largest position hai aur extra space O(n + z) hai.

Aam galti: har gap ko D se baant dena aur chattan bhool jaana.

**Jawab par binary search, phir zameen jahan tak de utna door lagao.**
