`m` stops (`0` se `m - 1`) wali ring road par bus ko track karo. Wo position `0` se shuru hoti hai. Har move position me `k` jodta hai: positive `k` matlab `k` stops aage, negative `k` matlab peeche.

Position `x` ke liye:

- **lap** poore chakkaron ki ginti hai, neeche ki taraf round karke (yaani position `-1` lap `-1` me hai);
- **stop** wo jagah hai jahan bus khadi hai, `0` se `m - 1` tak;
- **ahead** ye hai ki stop `0` tak pahunchne ke liye bus ko kitne stops aage chalna padega (`0` agar wahin hai).

**Function `ring_report(m, moves)` likho.** **Ye list return karta hai** jisme har move ke baad ki position ke liye ek tuple `(lap, stop, ahead)` hai.
