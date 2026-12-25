## Samasya

**Kaunse do decorators role check karte hain aur haal ki files rakhte hain, aur har stacking order kya print karta hai?**

```text
Input               Output
2 7                 asha:v0
front doctor asha   denied
front guard asha    ravi:v0
back nurse ravi     ravi:v0
back guard ravi     ravi:v0
edit ravi           open_file 2 1 1 ravi ravi
back doctor ravi
info back
```

Back darwaze par guard ko `ravi:v0` milta hai, kyunki cache check ke upar hai aur `allow` chalne se pehle jawab de deta hai.

## Samasya samjho

- Key role ko nahi dekhti, to jo cache tak pahunch gaya wo rakhi file par hit kar sakta hai.
- Raise karne wali call miss ginti hai aur kuch nahi rakhti.

> **Note:** edit cache saaf nahi karta, isliye purana text laut sakta hai.

## Hal tak pahuncho

### Example 1: front darwaze par size 1

Size 1 wala `front` darwaza. Doctor `a` padhta hai: miss, rakha. Guard `a` maangta hai: `allow` mana karta hai, cache tak baat hi nahi jaati, ginti wahi. Nurse `b` padhti hai: miss, `a` hata. `info` 0 hits, 2 misses aur ek rakha naam `b` dikhata hai.

**Kyun ye example?** upar wala decorator tay karta hai ki neeche wale tak pahunchoge bhi ya nahi.

### Brute force

Pairs ki list poori dhoondna aur har darwaze ke check ka order haath se likhna bhi yahi print karta hai. Tab har request `size` steps le sakti hai.

### Optimal

`allow` bulane se pehle raise karta hai. `keep` har decorated function ko apna `OrderedDict` deta hai: hit par `move_to_end`, miss par function bulao aur wo return kare tabhi rakho aur size zyada ho to pehli key hatao. `cache_info` wrapper ka attribute hai, aur `functools.wraps` attributes bahar copy karta hai.

## Code likho

Input padho, `keep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(size) hai.

Aam galti: asli code mein cache ko check ke upar rakhna, jisse private files kisi ko bhi mil jaati hain.

**Yaad se jawab dene se pehle dekho ki pooch kaun raha hai.**
