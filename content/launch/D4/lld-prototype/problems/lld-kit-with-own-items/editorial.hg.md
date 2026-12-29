## Samasya

**Kit ka clone aise banao ki dono kits na list share karein, na uske items.**

```text
Input              Output
7                  yes
kit home           yes
add home tape 3    home tape:3 gauze:2
add home gauze 2   yes
items home         bus tape:2 gauze:2
clone home bus
use bus tape 1
items bus
```

`bus` apne 3 tape aur 2 gauze se shuru hoti hai. Ek use karne par `bus` mein 2 tape bachte hain.

## Samasya samjho

- `find` kit ka asli `Item` deta hai, isliye bahar se `use` karne par kit badalti hai. Yahi chahiye.
- Isi khule darwaaze se aadha clone khatarnak hai: saanjha `Item` do kits mein ek saath badalta hai.
- `items()` list kisi aur ko deta hai, aur koi nahi jaanta wo uske saath kya karega.

> **Note:** Sirf bahar ka hissa copy karna shallow copy hai; jo bhi badal sakta hai sab copy karna deep copy hai.

## Hal tak pahuncho

### Example 1: do bus wali school picnic

Kit `one` mein 4 mask hain aur uska clone `two` banta hai. Doosri bus 3 mask use karti hai aur ek balm paati hai. `one` ki list mein ab bhi 4 mask hain aur balm nahi; `two` mein 1 mask aur 1 balm. Phir `one` se mask hat jaate hain, aur `two` ka 1 bacha rehta hai.

**Kyun ye example?** Isme list bhi badalti hai aur item bhi, dono taraf se, isliye har tarah ki sharing dikh jaati.

### Brute force

Fields jaise hain waise copy karo. List wale field mein sirf list ka arrow hai, isliye dono kits ek hi list par ishaara karti hain. Code chhota hai aur pehle `add` par hi galat.

### Optimal

`clone`, `Kit` ke andar hai, kyunki apni list sirf kit jaanti hai. Wo nayi kit banata hai, purane items par chalta hai aur har ek ke liye naya `Item` banata hai. Har field ka niyam ek hi hai: jo value kabhi nahi badal sakti, jaise naam, wo share ho sakti hai; jo object badal sakta hai use copy karna hi hai. `items()` bhi yahi niyam maanta hai aur nayi list return karta hai.

```text
        Kit ◆----------------> Item (given)
        name             0..*  name, count
        add, find, remove      use(n)
        items() : a new list
        clone(name)

   kit a --> list A --> [tape:3] [gauze:2]
   kit b --> list B --> [tape:3] [gauze:2]    after a.clone("b")
```

## Code likho

Ek `Kit` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a clone or a list of k items hai aur extra space O(k) hai.

Aam galti: List ke baad ruk jaana. Tab `add` aur `remove` un sab tests mein sahi chalte hain jo pehle dhyan mein aate hain, aur `use` phir bhi dono kits se piece nikaalta hai.

**Us aakhri object tak copy karo jo badal sakta hai.**
