Class `CallSheet` likho, jiski lines actors ko yaad rakhein par **kabhi kisi actor ko zinda na rakhein**. Actor `n` mein se kisi room mein `shared_ptr<Actor>` se rakha jaata hai.

- `CallSheet(int m)`: lines `1` se `m`, sab khaali.
- `void note(int k, const shared_ptr<Actor>& a)`: line `k` par actor `a` (kabhi empty nahi) likho, pehle wale ke upar.
- `shared_ptr<Actor> call(int k)`: line `k` ka actor, ya line khaali ho ya actor ab na ho to khaali pointer.
- `int stale()`: kitni likhi lines ka actor ab nahi hai. Khaali line stale nahi.

Program likha hua hai. Wo rooms aur ek `hand` rakhta hai jo ek actor pakad sakta hai. Actor tab tak hai jab tak koi room ya hand use pakde. Naye actors ko id `1, 2, 3, ...`.
