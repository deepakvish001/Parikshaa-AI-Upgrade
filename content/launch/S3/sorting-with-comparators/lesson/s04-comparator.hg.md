Asli data me **kai keys** hoti hain: score aur naam, ya x aur y. Kram ye hai: key 1 ki tulna karo; sirf barabari par key 2 ki; sirf wahan bhi barabari ho to key 3 ki.

**Pattern.** Har key ke liye baari-baari: agar 2 items us key par alag hain, to usi key se jawab lautao. Aakhri key ke baad barabari ki value lautao (C++ me `false`, Java me `0`).

```text
if (a.key1 != b.key1) return order by key1
if (a.key2 != b.key2) return order by key2
return tie
```

Har key apne aap upar ya neeche ja sakti hai. "Score descending, phir naam ascending" key 1 ke liye `a.score > b.score` aur key 2 ke liye `a.name < b.name` use karta hai.

**C++ pairs aur tuples** saade `<` se pehle se hi key-dar-key (lexicographic) tulna karte hain. Agar har key upar jaati hai, to comparator ki zaroorat hi nahi. "Score descending, naam ascending" ke liye ek trick hai `(-score, name)` rakhna aur saada `sort` lagana. (`-score` overflow nahi hona chahiye.) `<tuple>` ka `tie(...)` yahi tulna 1 line me banata hai: `return tie(b.score, a.name) < tie(a.score, b.name);`. Dekho ki neeche jaane wali key ke liye `a` aur `b` jagah badal lete hain.

**Java `Comparator` chains** yahi logic hisson se banati hain:

| Call | Matlab |
|---|---|
| `Comparator.comparingInt(Student::score)` | score se, ascending (bina boxing) |
| `.reversed()` | **ab tak ki poori chain** ulti karo |
| `.thenComparing(Student::name)` | barabari par naam se ascending |
| `.thenComparing(Student::name, Comparator.reverseOrder())` | barabari par naam se descending |
| `Comparator.comparing(Student::name)` | kisi bhi `Comparable` key se |

`Student::score` ek **method reference** hai: lambda `s -> s.score()` ka chhota roop.

**Hal kiya udaharan 3: pairs aur objects.** 5 points x se upar ki taraf sort hote hain, aur barabari par y se neeche ki taraf: (1,7) (1,3) se pehle aata hai. Phir 5 students score se neeche aur naam se upar sort hote hain. arjun aur ishaan dono ke 92 hain, to unke naam faisla karte hain; meera aur riya dono ke 88, wahi niyam.
