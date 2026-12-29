Ek bhatti par `n` kaam karne hain, number `1` se `n`. Kaam `i` ko aanch `heat[i]` chahiye: `1` yaani dheemi aur `2` yaani tez. **Sabse kam kitne heat change lagenge, ye batao. Agar koi bhi kram saare niyam nahi maan sakta, to jawab `-1` hai.**

- `m` niyam hain. Niyam `a b` kehta hai ki kaam `a` poora hone ke baad hi kaam `b` shuru ho.
- Kaam ek-ek karke hote hain, har kaam theek ek baar, aur kram tum chunte ho.
- Pehle kaam se pehle bhatti ko kisi bhi aanch par free set kar sakte ho.
- Uske baad jab bhi agle kaam ko doosri aanch chahiye, to wo **ek heat change** gina jaata hai.

Function `fewestChanges(n, heat, rules)` likho (Python aur C me: `fewest_changes`) jo ye lautaye.
