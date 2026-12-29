## Samasya

**Aise daam rakho jinhe kai threads ek hi waqt padhein aur kam threads badlein, aur aadha change kabhi kisi ko na dikhe.**

```text
Input         Output
8             -1
put rice 60   -1
put dal 90    60
put rice 62   90
or dal 5      rice
under 70      yes
up 10         dal rice
under 1000    -1
price salt
```

`or dal 5` ko dal mil jaata hai aur uska price waisa hi rehta hai. Phir 62 aur 90 dono 10 badhte hain, isliye rice 72 ka aur dal 100 ka hai.

## Samasya samjho

- `price`, `find` aur `snapshot` sirf padhte hain; `put`, `priceOr` aur `reprice` kuch badal sakte hain.
- `find` aur `reprice` der lete hain, kyunki har item ke liye program ka code call karte hain.
- Inme se har ek baaki sabke liye ek hi step hai, chahe kitni der lage.

> **Note:** Readers ek doosre ko pareshan nahi karte. Sirf reader aur writer karte hain, ya do writers.

## Hal tak pahuncho

### Example 1: sale ke waqt price board

soap 30 ka aur tea 990 ka hai, aur saare price 20 badhne hain. Writer nayi list banata hai: soap 50, aur tea 1010, jo mana hai. Wo nayi list phenk deta hai. Purani ko chhua hi nahi tha, isliye kuch theek nahi karna, aur wait karte readers 30 aur 990 dekhte hain.

**Kyun ye example?** Isse dikhta hai ki naye price purane map mein ek ek karke kyun nahi jaate.

### Brute force

Har method ko synchronized banao. Saare jawab sahi hain. Par das slow searches ek se das guna der leti hain, jabki koi kuch badalti nahi.

### Optimal

`ReentrantReadWriteLock` lo. Padhne wale methods read lock lete hain, jise kai threads saath pakad sakte hain. Badalne wale methods write lock lete hain, jo baaki sabko bahar rakhta hai. `reprice` naya map bharta hai aur ant mein swap karta hai; `snapshot` copy deta hai. `priceOr` read lock se dekhta hai, chhodta hai, write lock leta hai aur phir se dekhta hai. Ye shape saari locking ek class ke andar chhupa deti hai, isliye caller use bhool nahi sakta. Immutable map jise har writer badalta hai, writers ke ek lock ke saath, wo bhi sahi hai.

```text
                 Catalogue
                 prices: name -> price, sorted
                 one read-write lock
     readers together          |        a writer alone
     price, find, snapshot     |        put, priceOr, reprice
            |                                    |
            v                                    v
     «interface» Filter                 «interface» Rule
     accepts(name, price)               next(name, price)
```

## Code likho

Ek `Catalogue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a find, a reprice or a snapshot hai aur extra space O(n) hai.

Aam galti: Read lock pakde hue write lock maangna. Write lock saare readers ke jaane ka wait karta hai, aur unme se ek wahi thread hai.

**Readers ko share karne do, writer ko akela rehne do, aur change tabhi dikhao jab poora ho.**
