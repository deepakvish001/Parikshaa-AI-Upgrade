## Samasya

**Ek hi container mein kai types ki values kaise rakhein aur phir bhi sahi type wapas paayein?**

```text
Input            Output
6                new
int gate 40      new
str gate open    40
get int gate     refused
sneak int gate   40
get int gate     2
count any
```

`gate` ek baar `Integer` aur ek baar `String` ke roop mein rakha gaya, isliye dono puts naye hain. Raw call word ko `Integer` bana kar rakhna chahta hai; `cast` throw karta hai, purana `40` rehta hai, aur do values gini jaati hain.

## Samasya samjho

- Key naam aur declared type ka joda hai.
- `count` values dekhta hai, declared type nahi.
- Dono tarah ki list ki class `List` hi hai.

> **Note:** `Integer`, `Number` ki subclass hai, isliye ek value dono mein gini ja sakti hai.

## Hal tak pahuncho

### Example 1: ek value, do ginti

`5` ko `Number` ke neeche rakho. `Integer` ke saath `get` ko kuch nahi milta, kyunki key `Number` kehti hai. `countOf(Integer.class)` phir bhi use dhoondh leta hai, kyunki object khud `Integer` hai. Isliye dono sawaalon ke jawab alag hain.

**Kyun ye example?** declared type daraaz chunta hai, object ki asli class `isInstance` ka jawab deti hai.

### Brute force

Naam aur type se value ka map rakho aur har count par har value jaancho. Zyada se zyada 2000 operations aur 2000 records se lagbhag chaalis lakh jaanch hoti hain, jo kaafi tez hai.

### Optimal

`HashMap<Key, Object>` lo jisme `Key` naam aur `Class` rakhti hai. `put` pehle `type.cast(value)` karta hai, isliye galat value wala raw call map badalne se pehle throw karta hai. `get` `type.cast(map.get(key))` return karta hai, aur `cast(null)` `null` hi hai. `remove` aur replaced wala jawab map ke return values se aate hain. `countOf` values par `isInstance` ke saath loop chalata hai.

## Code likho

Ek `Registry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: generic signature par bharosa karna; raw call wo check chhod deta hai, kyunki `T` mit jaata hai aur object ko sach mein sirf `type.cast` jaanchta hai.

**Generics compile time par jaanchte hain; `Class` token run time par.**
