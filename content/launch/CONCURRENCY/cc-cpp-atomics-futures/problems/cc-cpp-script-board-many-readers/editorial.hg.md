## Samasya

**Readers board ko ek saath kaise dekhein jabki writer ko wo phir bhi akela mile?**

```text
Input      Output
3 3        look 10 30 together 2
10 20 30   add 35
L 2 1 3    saw 75 now 6 34
A 3 2 5
T 1 3 4
```

Do readers ek saath hote hain, teeno additions ginti mein aate hain, aur move ke dauraan dekha gaya total poora wala hai, 75.

## Samasya samjho

- `look` calls aapas mein overlap kar sakti hain, par `change` ke saath kabhi nahi.
- `change` kisi ke saath overlap nahi karta.
- Number ko khiskane wale change ki ek beech ki haalat hoti hai jo kisi ko nahi dikhni chahiye.

> **Note:** `look` `const` hai, phir bhi use mutex lock karna padta hai.

## Hal tak pahuncho

### Example 1: ek reader ke saamne move

Board `8 2` lo. Writer position 1 se position 2 mein 3 bhejta hai. Wo mutex ko apne liye lock karta hai aur pehle board ko `5 2` banata hai. Ab reader `look` call karta hai aur shared lock maangta hai. Mutex mana karta hai, to reader so jaata hai. Writer board ko `5 5` banata hai aur unlock karta hai. Reader jaagta hai aur total 10 dekhta hai, move se pehle jaisa.

**Kyun ye example?** total 7 wali aadhi haalat `5 2` kabhi dikhi hi nahi.

### Brute force

Dono functions mein ek hi `std::mutex` se numbers sahi aate hain. Par tab readers line mein lagte hain jabki saath padhne mein koi nuksaan nahi, aur yahan statement kehta hai ki wo overlap karein. Bahut readers ho to yahi line saari cost ban jaati hai.

### Optimal

Cells ke saath ek `std::shared_mutex` rakho. `look` `std::shared_lock` banata hai, jise kai threads ek saath pakad sakte hain. `change` `std::unique_lock` banata hai, jise ek hi thread pakad sakta hai, aur tabhi jab koi shared lock na ho. Dono locks apne destructor mein khulte hain, `f` ke exception par bhi. Mutex ko `mutable` declare karo.

## Code likho

Ek `CallBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(n) hai.

Aam galti: `change` mein shared lock le lena kyunki wo compile ho jaata hai; phir do writers ek hi purani value padhte hain aur ek addition gayab ho jaata hai.

**Padhne ke liye lock baanto, likhne ke liye apna rakho.**
