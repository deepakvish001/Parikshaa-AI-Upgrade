## Samasya

**Har tarah ke item ko apne token numbers kaise milein, bina counters haath se likhe?**

```text
Input   Output
4       0 2 1
2       R1 N1 F1
8       2
5 1 0   *R3 N2 lost
9       3 1 0 2 0 0
```

Window room token 2 leti hai, isliye room pointer, jo `int` wali line use karta hai, 3 pata hai. Naam ko doosra token milta hai, aur null naam pointer ko `lost`.

## Samasya samjho

- `double` aur `float` ka letter ek hai par types alag hain.
- Pointer usi type ki line use karta hai jise wo point karta hai.

> **Note:** null pointer koi counter nahi badalta.

## Hal tak pahuncho

### Example 1: naam, phir uska pointer

Khaali lines se shuru karo aur ek naam aur us naam ka pointer stamp karo. Naam string line ka token 1 leta hai aur `N1` banta hai. Pointer null nahi hai, to usi line ka token 2 leta hai aur `*N2` banta hai. Report ab 2 naam dikhati hai.

**Kyun ye example?** value aur pointer ek hi counter aage badhate hain.

### Brute force

Chhe integer variables rakho aur har branch mein badhao. In calls ke liye chalta hai, par har naye combination ko aur code chahiye, aur ek bhooli hui badhat baad ke saare numbers bigaad deti hai.

### Optimal

Class template ka static member har use kiye gaye type ke liye ek baar hota hai, isliye `Desk<T>` har `T` ka tayyar counter hai. Ek chhota template letter deta hai, chaar naam wale types ki full specialisations ke saath. Doosra template ek item stamp karta hai, aur `T*` ke liye uski partial specialisation null check karke point ki hui value stamp karti hai. Comma operator par fold pack ko left se right chalata hai. `nameCount` ek fold hai jo har string type ke liye `1` jodta hai.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: saare types ka ek counter rakhna, ya `X` wale saare types ka ek.

**Class template ka static data har type ka alag hota hai, isliye type ko hi counter chunne do.**
