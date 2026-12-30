## Samasya

**Samay, machine number aur ek chhoti ginti ko ek number me pack karo, aur aise number ko phir alag karo.**

```text
Input         Output
8             8
1000 2 3      9
make 1000 1   24
make 1000 1   72
make 1000 3   32 1
make 1002 1   0 4
since 1001    1002 1 0
since 1000
read 72
```

Neeche 5 bits hain, isliye ek millisecond ki keemat 32 hai. 1002 se 64 aata hai, machine 1 usme 8 jodti hai aur sequence 0 kuch nahi: 72.

## Samasya samjho

- Alag machines ki ids kabhi nahi takraatin, kyunki unke machine bits alag hain.
- Ek machine ki apni ids bhi nahi takraatin, kyunki ya to samay alag hai ya sequence.
- Network par kisi se nahi poocha jaata, isliye head office ki line band ho tab bhi parcel ko id milti hai.

> **Note:** Ek millisecond ki ids ki ginti ek hi machine ki hoti hai. Doosri machine bhi 0 se shuru karti hai.

## Hal tak pahuncho

### Example 1: ek id ke hisse alag karna

`epoch` 0, `machine_bits` 2, `seq_bits` 2 aur id 45 lo, binary me 10 11 01. Sabse neeche ke dono bits 1 dete hain, unse upar ke dono 3, aur jo bachta hai wo 2. Yaani machine 3 ne ise samay 2 par banaya, wahan apne doosre parcel ke liye.

**Kyun ye example?** Dono raaston par seemaayein wahi hain. Ek bhi shift galat ho to `read` wo numbers nahi deta jo `make` ne liye the.

### Brute force

Saare stamps rakho aur har baar barabar wale gino. 2000 parcels par ek id ke liye 2000 tak kadam, aur list kabhi chhoti nahi hoti.

### Optimal

`first(time)` samay ke hisse ko neeche ke dono hisson ke upar le jaata hai. `make` uske neeche machine aur sequence jodta hai. Ghadi peeche nahi jaati, isliye aakhri millisecond aur uska sequence number hi machine ko yaad rakhna hai. `read` right shift aur masks lagata hai.

## Code likho

Ek `ParcelIds` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(1) hai.

Aam galti: Machine number ko sabse upar rakhna. Ids unique rehti hain, par ek shaam ke parcels poori range me bikhar jaate hain, aur `since` ek hi tulna se nahi ho paata.

**Bits ka kram tay karta hai ki ids kis hisaab se sort hongi, isliye pehle wo rakho jo tum poochoge.**
