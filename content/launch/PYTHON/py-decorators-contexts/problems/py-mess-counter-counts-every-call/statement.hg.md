Aisa decorator likho jo gine ki har function kitni baar call hua.

**`count_calls` likho.** `count_calls(fn)` ek naya function return karta hai jo wahi karta hai jo `fn` karta hai: wahi arguments, wahi return value, wahi exception. Naye function par ek attribute `calls` hota hai: ab tak wo kitni baar call hua. Pehli call se pehle ye `0` hota hai. Jo call exception par khatam ho, wo bhi gini jaati hai.

Program do functions par `@count_calls` lagata hai, `plate(roll)` aur `curry(roll, spoons)`, aur dono ko use karta hai. Har function ki apni alag ginti hai. `spoons` `0` ho to `curry` `ValueError` raise karta hai, aur us request ke liye program `no curry` print karta hai.
