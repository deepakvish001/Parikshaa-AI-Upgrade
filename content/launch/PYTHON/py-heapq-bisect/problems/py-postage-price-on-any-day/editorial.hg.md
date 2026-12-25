## Samasya

**Entries judte, hatte aur copy hote hue kisi bhi din ka chalta daam kaise nikalein?**

```text
Input            Output
7                2
set 0 10 5       5
set 0 3 2        -1
ask 0 9          2
ask 0 10         no
ask 0 2
changes 0 3 10
drop 0 4
```

Days `[3, 10]` hain aur daam `[2, 5]`. Din 9 par din 3 wali entry lagti hai, din 10 ko 5, din 2 ko `-1`, aur 3 se 10 tak do entries hain.

## Samasya samjho

- Daam agli dated entry tak chalta hai.
- `drop` ko theek din chahiye, `price_on` ko nahi.
- Teen books hain, aur copy independent honi chahiye.

> **Note:** `-1` matlab abhi koi entry nahi; `0` asli daam hai.

## Hal tak pahuncho

### Example 1: entry hatana

Din 8 ko 6, phir din 1 ko 4 set karo. Lists `[1, 8]` aur `[4, 6]` hain. Din 9 par 6 milta hai. Din 8 drop karo: dono lists se position 1 jaati hai, aur din 9 par ab 4 hai.

**Kyun ye example?** purana daam bina kisi extra kaam ke wapas aa jaata hai.

### Brute force

Dictionary rakho aur har sawaal par saare din dekho. 25000 entries aur 25000 sawaalon par ye 600 million se zyada baar dekhna hai.

### Optimal

`days` sorted rakho aur `prices` uske saath. Daam likhne ke liye `bisect_left` jagah deta hai: din wahan hai to daam badlo, warna dono lists mein insert karo. Poochhne ke liye `bisect_right(days, day)` un entries ko ginta hai jo `day` ke baad nahi; us position se pehli wali chalti hai, aur position 0 matlab koi nahi. `changes` `last` ke `bisect_right` aur `first` ke `bisect_left` ka antar hai. `copy` ko dono lists slice karni hain, kyunki list assign karna bas doosra naam deta hai.

## Code likho

Ek `PriceBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) for moving items, O(q log q) comparisons hai aur extra space O(q) hai.

Aam galti: object copy karna par uski lists share karna.

**Do parallel lists saath badalti hain ya bilkul nahi.**
