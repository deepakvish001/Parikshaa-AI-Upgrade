## Samasya

**Har note ke baad wo jode gino jinka gap theek D hona majboori hai.**

```text
Input   Output
4 4 5   1
1 2 5   2
3 4 5   4
3 1 5   4
4 2 7
```

Pehle do alag pairs bante hain. Teesra note unhe jodkar do aur banata hai. Aakhri note jhootha hai aur kuch nahi badalta.

## Samasya samjho

- Fark sirf unke beech tay hai jo accepted notes se jude hain.
- Ek hi group ke andar wala note ya to pehle se pata hai ya jhootha hai: dono me kuch nahi badalta.
- Jodaa dono order me gina ja sakta hai, par ek hi baar.

> **Note:** Isliye sirf do groups jodne wale notes matter karte hain.

## Hal tak pahuncho

### Example 1: do chhoti chains

`D = 2` lo, ek group jiske times 0 aur 2 hain, aur doosra jiske times 0 aur 1. Ek note doosre group ka shift 2 tay karta hai, to wo 2 aur 3 ban jaata hai. Har ek ko pehle group me dhoondo: time 2 ko time 0 milta hai, ek naya pair. Time 3 ko kuch nahi. Phir 2 aur 3 add karo.

**Kyun ye example?** Isse dikhta hai ki group ke andar ke pairs pehle gine ja chuke hain, sirf cross pairs naye hain.

### Brute force

Har note ke baad har group ko dobara times do aur saare jode check karo. Ye bahut slow hai.

### Optimal

Har mulaqati ka group aur group ke andar uska time rakho, aur har group ke liye time se members ki ginti ka map. Do groups jodne wala note ek ka shift tay karta hai. Hamesha chhota group move karo, to har mulaqati zyada se zyada 16 baar move hota hai. Naye time t wale har moved member ke liye bade group me t + D aur t − D ki ginti jodo (D = 0 ho to sirf ek), aur saare lookups ke baad moved members insert karo. Total kabhi ghatta nahi.

## Code likho

Input padho, `knownPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:visitors-known-to-be-d-apart-run]]

Time complexity O(m + n log n) expected hai aur extra space O(n) hai.

Aam galti: note ke order se tay karna ki kaun sa group move hoga. Tab notes ki lambi list ek bade group ko baar-baar move karti hai.

**Fark ek group ke andar ki baat hai, isliye har group me values gino aur chhote ko bade me milao.**
