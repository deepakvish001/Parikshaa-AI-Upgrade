## Samasya

**Dobara aayi request ko be-asar banao, jab alag alag requests saath chalti rahein.**

```text
Input             Output
6                 1
desk 5            1
book k1 meera 2   3
book k1 meera 2   0
left              2
book k2 ravi 4
book k2 ravi 3
```

`k1` ek baar book hoti hai aur dono baar 1 deti hai. `k2` 4 jagah par fail hoti hai aur 3 par chalti hai, kyunki failure rakha nahi jaata.

## Samasya samjho

- Key batati hai ki kaunsi request hai, aur person aur count dikhate hain ki sach mein wahi hai.
- Purani booking ka jawab entry se aata hai, isliye hall bhara ho to bhi fark nahi padta.
- Jagah payment se pehle li jaati hain aur fail hone par wapas hoti hain.

> **Note:** Jo request dobara bhejne par doosra asar na kare, use idempotent kehte hain.

## Hal tak pahuncho

### Example 1: key `m7`, anu ke liye do baar bheji, 2 jagah bachi hain

Dono copies `m7` dhoondhti hain aur unhe wahi entry milti hai. Pehli use lock karti hai, 2 jagah leti hai aur pay karti hai. Doosri entry par rukti hai. Is beech dev `m8` se poochta hai, 0 jagah paata hai aur use turant 0 milta hai. Phir pehli receipt 9 likhti hai, aur doosri 9 padhti hai.

**Kyun ye example?** Isme ek copy hai jise rukna hai aur ek ajnabi jise nahi.

### Brute force

Poore `book` par ek lock rakho. Sahi hai, par ek slow card ke liye poora sheher rukta hai.

### Optimal

Desk ke paas table aur jagah ke liye ek chhota lock hai. Har `Request` ka apna lock hai, jo payment ke dauraan pakda rehta hai. Table `shared_ptr` deti hai, isliye saari copies ke liye entry wahi rehti hai.

```text
  phone 1 --+
  phone 2 --+--> BookingDesk ------------> «interface» Till
  phone 3 --+    - mutex: keys, places       charge(person, count)
                 book, left                          ^
                     | 0..*, by key                  |
                     v                       CashTill (the program's)
                   Request
                     - its own mutex
                     - person, count, receipt
```

## Code likho

Ek `BookingDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log k) for a request hai aur extra space O(k) hai.

Aam galti: Key ko payment ke baad likhna. Tab do copies ko kuch nahi milta aur dono pay karti hain.

**Kaam shuru hone se pehle key likho, aur uski copies ko jawab ka intezaar karne do.**
