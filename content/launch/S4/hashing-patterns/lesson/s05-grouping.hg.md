Kabhi sawaal "kitne?" nahi balki "kaunse items saath hain?" hota hai. Tab har item ko ek **signature** do: ek key jo tabhi barabar ho jab 2 items ek hi group me hon. Signature se list wala map grouping kar deta hai.

| items saath hain jab... | signature |
|---|---|
| unme kisi bhi kram me same letters hon | sorted word: `pots` → `opst` |
| unka letter pattern same ho | pehli baar ke codes: `noon` → `abba` |
| unka set same ho, repeats chhod kar | sorted distinct values |
| pair ulta bhi ho sakta hai | `(min, max)` |
| ek doosre ka shift kiya roop ho | padosiyon ke beech ke gaps |

```text
groups = empty map          # signature -> list of items
for each item w:
    groups[signature(w)].append(w)
the number of groups is groups.size(); each list is 1 group
```

Achhi signature ki 2 khoobiyan hain. **Barabar items ko barabar keys milti hain**, to koi group do me nahi tootta. **Alag items ko alag keys milti hain**, to koi 2 groups mil nahi jaate. Code se pehle dono niyam ek chhote case par jaancho. Word ki length pehla niyam paas karti hai aur doosra fail: `pots` aur `moon` saath aa jaate.

C++ me sorted `string` `unordered_map<string, vector<string>>` ke liye taiyaar key hai. Numbers ke pair ka `unordered_map` me koi hash nahi, to 2 ints ko 1 `long long` me pack karo, ya `map` lo. Java me ek `char[]` sort karo aur `new String(c)` banao. Phir `groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w)` pehli baar list banata hai aur har baar usme jodta hai.

Kharcha: L length ka word sort karna O(L log L) hai, to n words O(n·L log L) lete hain. Chhote words ke liye ye theek hai. Jab words me sirf lowercase letters hon, tab 26 letter counts se bani signature O(L) leti hai.

> **Note:** Java `char[]` par `c.toString()` ko kabhi key mat banao. Wo `[C@1b6d3586` jaisa address deta hai, to 2 barabar words ko 2 alag keys milti hain.
