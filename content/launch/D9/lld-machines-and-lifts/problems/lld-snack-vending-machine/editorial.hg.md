## Samasya

**Aisi machine banao jo coins ko teen jagahon ke beech ghumaaye aur bikri kabhi aadhi na chhode.**

```text
Input                Output
11                   yes
new m1 largest       yes
open m1              yes
load m1 chips 12 5   yes
coins m1 5 2         yes
coins m1 1 4         yes
close m1             yes
insert m1 10         ok
insert m1 10         5 1 1 1
buy m1 chips         26
take m1
cash m1
```

12 ke chips ke liye 20 daale gaye. Do 10 machine ke coins mein judte hain, 8 ko 5, 1, 1, 1 chuna jaata hai, aur 26 machine mein rehta hai.

## Samasya samjho

- Apne coins, daale gaye coins aur tray teen alag cheezein hain, isliye teen fields hain.
- `cancel` wahi coins wapas deta hai jo aaye the, isliye credit ek list hai, sirf number nahi.
- Service ek flag hai jise har method sabse pehle dekhta hai.

> **Note:** Chhutta kaise chunna hai, ye faisla dukaan badalti rehti hai. Wo `ChangeMaker` ke peeche rehta hai, machine mein nahi.

## Hal tak pahuncho

### Example 1: machine jo chhutta nahi de sakti

Slot 3 ka hai, machine khaali hai, aur khareedne wala 5 aur 5 daalta hai. Copy mein do 5 hain, aur 7 dena hai. `LargestFirst` ek 5 leta hai, 2 bach jaata hai, aur jawab `no_change` hai. Copy phenk di jaati hai: cash ab bhi 0 hai aur credit 10 hai.

**Kyun ye example?** Isse dikhta hai ki mana ki gayi bikri kuch nahi badalti, jabki coins saath mein gine ja chuke the.

### Brute force

Daale gaye coins seedhe cash box mein daalo aur credit ko number rakho. Fail hui bikri ko phir haath se theek karna padta hai, aur `cancel` ko pata nahi rehta ki kaun se coins aaye the.

### Optimal

`buy` apne sawaal words ke kram mein poochta hai. Phir apne coins ki copy leta hai, daale gaye coins jodta hai aur change maker ko ek aur copy deta hai. Chhutta milne par hi fields badalte hain, sab ek hi jagah. Isliye aisa koi pal nahi jab machine aadhi bikri mein ho, aur koi bhi change maker lag jaata hai.

```text
   SnackMachine ----------------> «interface» ChangeMaker
   own coins, inserted, tray        pick(amount, coins)
   service or not                      ^          ^
        |                              |          |
        | 0..*                   LargestFirst  SmallestFirst
      Slot                                     (the program's)
   price, count
```

## Code likho

Ek `SnackMachine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) for a sale of c coins hai aur extra space O(c) hai.

Aam galti: Change maker ko wahi map de dena jise machine aage istemal karti hai. `LargestFirst` use sirf padhta hai, isliye tumhare apne tests pass hote hain; `SmallestFirst` use kharch karta hai, aur har coin do baar nikalta hai.

**Pehle poora kadam copy par nikalo, phir apne fields badlo.**
