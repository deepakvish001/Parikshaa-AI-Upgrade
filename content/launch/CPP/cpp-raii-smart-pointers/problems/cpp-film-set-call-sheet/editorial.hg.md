## Samasya

**Kaunsi class numbered lines par actors ko yaad rakhti hai par kisi ko zinda nahi rakhti?**

```text
Input      Output
2 3 7      1 1
in 1       1 1
note 1 1   1 1
call 1     0 0
out 1      0 0
call 1     1 0
stale      0 0
call 2
```

Line 1 actor 1 ko yaad rakhti hai. `out 1` ke baad koi owner nahi bachta, isliye actor destroy ho jaata hai: call ka jawab 0, ginti 0, aur ek likhi hui line stale hai. Line 2 kabhi likhi hi nahi gayi.

## Samasya samjho

- Actor tab tak jeeta hai jab tak koi room ya hand uska `shared_ptr` pakde.
- Har line ka doosra number dikhata hai ki tumhari sheet chupke se actors ko pakad to nahi rahi.

> **Note:** khaali line aur stale line dono khaali jawab deti hain, par gini sirf stale jaati hai.

## Hal tak pahuncho

### Example 1: ek line aur ek hand

Room 1 mein actor 1 aata hai aur line 3 use note karti hai. `take 3` se hand doosra owner ban jaata hai. `out 1` pehla owner hata deta hai; ek owner bacha hai, isliye `call 3` abhi bhi 1 deta hai. `free` aakhri owner hata deta hai, actor destroy hota hai, aur ab `call 3` 0 deta hai aur `stale` 1.

**Kyun ye example?** ek hi line do alag jawab deti hai jabki sheet khud kabhi badli hi nahi.

### Brute force

Sirf ids rakho aur har sawaal par saare rooms aur hand mein wo id dhoondho. Chalta hai, par har line par hazaar steps tak lagte hain, aur class ko rooms ke baare mein bataya bhi nahi jaata.

### Optimal

`weak_ptr` us object ko dekhta hai jise `shared_ptr` owners zinda rakhte hain, aur `use_count` mein kuch nahi jodta. Har line par ek rakho. `call` `lock()` lautata hai, jo actor ke rehte asli `shared_ptr` hai aur warna khaali, isliye caller use aaram se rakh sakta hai. `stale` sirf likhi hui lines par `expired()` dekhta hai, har line ke ek `bool` se, kyunki default `weak_ptr` bhi expired hota hai.

## Code likho

Ek `CallSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(m) hai.

Aam galti: sheet par `shared_ptr` rakhna; phir jo ek baar note hua wo kabhi jaata hi nahi.

**shared_ptr se own karo, weak_ptr se sirf dekho, aur use karne se pehle lock karo.**
