## Samasya

**Kai logon ko bina lock ke ek item badalne do, aur koi badlaav chupke se kabhi na khoye.**

```text
Input            Output
8                added
add soap 10      10 1
open ravi soap   10 1
open asha soap   saved
save ravi 8      conflict
save asha 7      8 2
show soap        done
take soap 3      5 3
show soap
```

Ravi aur Asha ek hi version se shuru karte hain. Pehla write jeetta hai, doosre ko bata diya jaata hai, aur Asha ko phir padhna padta hai.

## Samasya samjho

- Snapshot ek pal ki yaad hai: us waqt ka amount aur version.
- `write` caller par bharosa nahi karta; versions wo khud milata hai.
- Conflict ek aam jawab hai, haadsa nahi. Phir se try karna hai ya nahi, ye caller tay karta hai.

> **Note:** Isi ko optimistic locking kehte hain: maan lo ki koi beech mein nahi aayega, aur likhte waqt jaanch lo.

## Hal tak pahuncho

### Example 1: do dukaandaar aur 20 pattiyon ki ek shelf

Editor version 1 par 20 padhta hai aur 5 lena chahta hai. Uske likhne se pehle doosra dukaandaar 12 kar deta hai, version 2. Version 1 wala write nakaam hota hai. Doosri try 12 padhti hai, step 7 kehta hai, aur version 3 likha jaata hai.

**Kyun ye example?** Conflict ke baad 15 likhna un pattiyon ko wapas le aata jo bik chuki hain.

### Brute force

Padhne se likhne tak item ko lock kar do. Kisi ka kaam nahi khota, par chai peene gaya ek insaan poori dukaan rok deta hai.

### Optimal

Store har item ka version rakhta hai aur use ek hi jagah milata hai, `write` mein. Editor sirf `Store` interface jaanta hai aur read, step, write ko ek block ki tarah dohrata hai. Step ek object hai, isliye usse naye amount par phir poochha ja sakta hai. Tries ki ginti seemit hai, isliye bahut vyast item par bhi jawab milta hai, anant loop nahi.

```text
   StockEditor -----------> «interface» Store
   change(name, step)         add, read, write
       |                        ^          ^
       v                        |          |
   «interface» Step        StockStore <-- BusyStore
     next(amount)            |            (the program's)
        ^     ^              | hands out
        |     |              v
      Take  Double         Snapshot
   (the program's)         name, amount, version
```

## Code likho

Ek `StockEditor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) for a change with t tries hai aur extra space O(n) for n items hai.

Aam galti: Amounts milana, ya conflict ke baad pehla jawab phir likh dena. Pehla us badlaav ko chhod deta hai jo wapas usi number par aaya, doosra kisi aur ka kaam mita deta hai.

**Conflict ke baad purana jawab bekaar hai: phir se padho aur phir se socho.**
