**Saved train plans ke har type `6` sawaal ka jawab do.** Plan front se back tak wagons ki row hai. Plan `0` khaali hai.

Har order purana plan `p` lekar naya banata hai, number `1`, `2` aise. Purane plans rehte hain aur dobara use hote hain.

- `1 p x`: front par `x` kg wagon jodo.
- `2 p x`: back par `x` kg wagon jodo.
- `3 p`: front wagon hatao.
- `4 p`: back wagon hatao.
- `5 p`: wagons ka order ulta karo.

Sawaal naya plan nahi banata, kuch nahi badalta:

- `6 p w`: lift `w` kg uthati hai. Plan `p` ke wagons ek ek karke, hamesha bacha sabse halka, jab tak agla load ko `w` se upar na kare. Kitne upar jaate hain?

`answerCage(kind, plan, value)` likho (Python aur C me: `answer_cage`) jo jawab lautaye. `value` me `x` ya `w`, aur kinds `3`, `4`, `5` ke liye `0`.
