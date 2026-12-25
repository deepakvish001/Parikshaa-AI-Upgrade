Film set par har take se pehle slate dikhaya jaata hai. Take numbers script girl rakhti hai, aur usse **tabhi poochna hai jab number koi na bataye**. Har sawaal ek number kharch kar deta hai.

**Function `makeSlate(nextTake)` likho.** Ye ek function `slate(scene, take, label)` return karta hai jo string `label take=take` return karta hai.

- Agar `take` pass nahi hua (ya `undefined` hai), to wo `nextTake(scene)` hai, us call mein ek hi baar poocha hua.
- Agar `label` pass nahi hua (ya `undefined` hai), to wo scene, ek `/` aur final `take` hai, jaise `7/2`.
- Baaki har value waise hi rehti hai jaise pass hui, `0` aur `null` bhi.

Program do camera units ke liye ek ek slate banata hai. Wo har call ka result print karta hai aur ant mein batata hai ki har unit ka `nextTake` kitni baar call hua.
