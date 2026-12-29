**Class `MessAccount` likho**, jise `MessAccount(store)` se banate hain; `store.get()` balance (shuru mein `0`) padhta hai aur `store.put(v)` naya balance likhta hai, jisse passbook mein line judti hai. Threads iske do methods kabhi bhi call kar sakte hain:

- `charge(x)` balance mein `x` jodta hai (refund ke liye negative), ek `put` se.
- `charge_all(amounts)` `amounts` ke har `a` ke liye, order mein, `self.charge(a)` call karta hai. Inke beech mein doosre thread ka koi charge nahi aa sakta. `amounts` ko ek `for` loop se padho; ise sirf ek baar padh sakte hain.

Class ke aas paas ka program likha hua hai. `charge_all` ke dauraan doosra thread ek visitor ke khane ka `charge` karne ki koshish kar sakta hai; wo poore batch ke baad hi aana chahiye. Jo program kabhi aage nahi badh sakta wo `STUCK` print karta hai.
