## Samasya

**Kisi bhi event type ki bus kaise likhein jo listeners ke list badalne par bhi sahi rahe?**

```text
Input                 Output
2 5                   yes
sub w sweets 1        ok
once w sweets 2       no
sub w sweets 1        2 1=jalebi !2=jalebi
pub w sweets jalebi   1 1=ladoo
pub w sweets ladoo
```

Stall 1 subscribe karta hai, stall 2 ek baar wala listener jodta hai aur stall 1 ka doosra `sub` mana ho jaata hai. Isliye `jalebi` do listeners tak pahunchta hai aur `ladoo` sirf ek tak.

## Samasya samjho

- Type `E` poori bus ka hota hai, isliye word bus sirf words leti hai.
- `Listener<? super E>` se `Listener<Object>` kisi bhi bus par jud sakta hai.
- Kise call karna hai ye `publish` shuru hote hi tay ho jaata hai.

> **Note:** har `once` aur `relay` ek naya object banata hai, isliye wo kabhi duplicate nahi hota.

## Hal tak pahuncho

### Example 1: beech mein jaane wala listener

Maano ek topic par `once` listener A hai aur phir stall 2. Ek message aata hai. Hum list `[A, 2]` ki copy banate hain aur copy par chalte hain. A call hota hai aur asli list se khud ko hata leta hai, jo `[2]` ban jaati hai. Copy mein dono abhi bhi hain, isliye agla call stall 2 ka hai. Jawab 2 hai.

**Kyun ye example?** copy ke bina A ko hatane se stall 2 pehli jagah par aa jaata aur loop use laangh jaata.

### Brute force

Har topic ki list rakho aur har publish par copy karo. Yahan list bahut lambi nahi hoti aur zyada se zyada 2000 operations hain, isliye ye seedha tareeka kaafi tez hai.

### Optimal

Topic se `List<Listener<? super E>>` ka `HashMap` rakho. `subscribe` jodne se pehle `contains` dekhta hai. `unsubscribe` wahi return karta hai jo `remove` deta hai. `publish` `new ArrayList<>(list)` banata hai, uske har listener ko call karta hai aur copy ka size return karta hai. Jo listener subscribe kare ya chala jaaye wo sirf asli list badalta hai, loop par asar nahi hota.

## Code likho

Ek `Bus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(L) hai.

Aam galti: asli list par loop chalana; for-each kai baar `ConcurrentModificationException` deta hai, aur index wala loop chupchaap listeners chhod deta hai.

**Snapshot ko bhejo, asli list ko badlo.**
