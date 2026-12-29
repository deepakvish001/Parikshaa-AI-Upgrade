**`FewPayments` aur `Group` classes likho**: doston ka group kharcha baantta hai aur baad mein kam payments mein hisaab karta hai.

Har insaan ka balance paise mein hai: `0` se upar matlab use paisa milna hai, `0` se neeche matlab use dena hai. `Payment(payer, receiver, amount)` aur interface `Planner` diye hue hain. `plan(balances)` ko naam se balance ka map milta hai aur wo aise payments return karta hai jinse sab `0` ho jaayen.

`FewPayments()` ek planner hai. Wo ek hi step dohraata hai jab tak har balance `0` na ho:

1. Jinhe dena hai unhe alphabetical order mein dekho. Pehla insaan jise theek utna dena hai jitna kisi ko milna hai, usi ko deta hai (alphabetical order mein pehle wale ko).
2. Aisi jodi na ho to jise sabse zyada dena hai wo use deta hai jise sabse zyada milna hai, dono mein se chhota amount. Barabari par: alphabetical order.

`Group(planner)` bina member ke shuru hota hai:

- `join(name)`: pehle se member ho to `false`.
- `spend(payer, amount, names)`: `payer` ne `names` ke logon ke liye `amount` diya, barabar hisson mein. Bache hue paise list ke pehle naamon par ek ek karke jaate hain. `payer` ka usme hona zaroori nahi. Koi member na ho ya naam do baar aaye to `false`.
- `pay(payer, receiver, amount)`: ek member ne doosre ko paisa diya, kitna bhi. Koi member na ho ya dono ek hi hon to `false`.
- `leave(name)`: sirf `0` balance wala member ja sakta hai, warna `false`.
- `balance(name)`: anjaan ke liye `0`.
- `usePlanner(planner)`: ab se ye planner istemal karo.
- `suggest()`: saare members ke liye planner ke payments, usi ke order mein. Koi balance nahi badalta.
- `settle()`: wahi list, aur har payment record bhi hota hai.

Mana ki gayi call kuch nahi badalti. Program ke paas kai groups hain aur apna ek planner bhi. **Planner ko jo map mile use wo badal sakta hai**; group ko isse nuksaan nahi hona chahiye.

Python mein naam `use_planner` hai.
