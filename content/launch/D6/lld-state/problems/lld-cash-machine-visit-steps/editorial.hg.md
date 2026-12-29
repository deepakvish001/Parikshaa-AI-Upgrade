## Samasya

**Customer ko card, pin aur amount se le jao, aur jo us kadam ka nahi hai use mana karo.**

```text
Input                Output
10                   refused
card asha 4321 900   ok
machine m1 500       wrong
pin m1 4321          ok
insert m1 asha       notes
pin m1 1111          paid
pin m1 4321          empty
amount m1 250        accepts:asha check:asha check:asha take:asha:500
amount m1 500
state m1
calls
```

Pehla pin bina card ke aata hai, isliye mana hota hai aur bank se poocha nahi jaata. Bank ki list mein ek accept, do check aur ek take hai.

## Samasya samjho

- Zyadatar states mein zyadatar calls mana hain, isliye base class `Step` mana karti hai aur har state thoda sa allow karta hai.
- Card aur galat pin visit ke hain; wo uske state objects mein rehte hain.
- `endVisit()` akeli jagah hai jo ready ya empty chunti hai.

> **Note:** Bank constructor se andar aata hai, isliye test wala bank har call likh sakta hai.

## Hal tak pahuncho

### Example 1: gaon ke bazaar ke paas ki machine

Machine mein 300 hain. Customer galat pin daalti hai, aur `NeedPin` ka counter 1 hai. Wo cancel karti hai, aur wo object chhoot jaata hai. Wo card phir daalti hai: naya `NeedPin` 0 se shuru hota hai. Sahi pin `NeedAmount` mein le jaata hai, 300 milte hain, aur machine empty hai.

**Kyun ye example?** Counter visit ke saath hi chala gaya, reset wali kisi line ke bina.

### Brute force

`card`, `pinOk` aur `wrong` machine ke fields rakho aur har method ke shuru mein dekho. Ye sahi ho sakta hai, par visit khatam hone ke har raaste par teeno ko reset karna padta hai.

### Optimal

Har kadam ko ek class do. Machine call aage bhejti hai, state jawab deta hai aur agla state rakhta hai. Visit ka data apne objects ke saath banta aur chhootta hai, aur bank sirf ek state se call hota hai.

```text
  CashMachine ----------> «interface» Bank
  cash, step              accepts, check, block, take
      |  1
      v
     Step   (refuses every call)
      ^
      |
   +--+-----+-------------+
   |        |             |
 Empty    Ready         Visit (card, cancel)
                          ^
                          |
                   +------+-------+
                NeedPin(wrong)  NeedAmount
```

## Code likho

Ek `CashMachine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for a machine hai.

Aam galti: Visit khatam hone par `pinOk` jaisa flag chadha chhod dena. Tab agla card bina pin ke seedha amount par pahunch jaata hai.

**Data ko us state mein rakho jise uski zaroorat hai, to wo us state se zyada nahi jeeyega.**
