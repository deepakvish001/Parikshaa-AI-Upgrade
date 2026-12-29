## Samasya

**Waiter se cook tak order ek chhoti queue se pahunchao, jo bina order khoye band ho sake.**

```text
Input    Output
6 2      -
take     2:in 1:11
put 11   3:in
put 12   4:in
put 13   -
put 14   6:12 5:in
take
```

Call 1 khaali queue par sota hai aur call 2 se 11 paata hai. Call 5 ko andar do order milte hain to wo sota hai, jab tak call 6 order 12 lekar jagah na banaye.

## Samasya samjho

- `put` aur `take` alag wajah se sote hain, par band hone par dono ko react karna hai.
- Band ka matlab khaali nahi: jo order le liya gaya wo pakega.
- Ek hi waqt mein kai thread so sakte hain, waiter ya cook.

> **Note:** `put` call karne wala lock ko dekhta hi nahi. Saara wait class ke andar hai, isliye koi caller use bhool nahi sakta.

## Hal tak pahuncho

### Example 1: band hone ka waqt, andar ek order

Limit 1 hai. Ek waiter 40 daalta hai, doosra 41 lekar sota hai. Kitchen band hota hai: doosra waiter jaagta hai, flag dekhta hai aur `False` paata hai. Ek cook 40 leta hai, agle cook ko `None` milta hai aur wo ghar jaata hai.

**Kyun ye example?** Isme band hone ke dono jawab dikhte hain: naye order refuse, purane ab bhi milte hain.

### Brute force

Bina thread ke ek loop soti hui calls ki list rakh kar har badlaav ke baad sabko try kar sakta hai. Isse niyam samajh aate hain, par asli kitchen mein har caller ek thread hai aur use khud sona hai.

### Optimal

Queue ke paas teen cheezein hain: orders, ek flag aur condition. Har method lock leta hai, apni shart par `while` mein sota hai, chhota sa badlaav karta hai aur baakiyon ko jagata hai. `put` jaagne ke baad poochta hai ki queue band to nahi; `take` poochta hai ki order hai ya nahi. Data aur lock ek class mein hain, isliye har niyam ek hi jagah likha hai.

```text
  waiter threads            OrderQueue             cook threads
  put(order) ------->  put, take, close  -------> take()
                        _orders  (at most limit)
                        _closed
                             |
                             | one lock, one place to sleep
                             v
                           cond
```

## Code likho

Ek `OrderQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call, and one look for each thread that is woken hai aur extra space O(limit) hai.

Aam galti: `take` mein closed flag pehle dekhna. Din bhar chalta hai, aur shaam ke aakhri order gaayab ho jaate hain.

**Band karna aane wale ko rokta hai, jo andar aa chuka use nahi.**
