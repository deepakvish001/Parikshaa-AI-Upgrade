Festival mein stage host ek **source** se messages padhta hai. `source.next()` `{ value, done }` ka promise deta hai, jo der se aa sakta hai, kabhi na aaye, ya reject ho. `source.return()` source ko batata hai ki ab koi nahi poochega.

**`async function* untilQuiet(source, ms, clock)` likho.** Ye source ki values ek ek karke yield karta hai.

- `source.next()` tabhi poochho jab tumhara reader tumse value maange, pehle kabhi nahi.
- Agar jawab **is baar poochne** ke `ms` ke andar na aaye, to normal khatam ho jao. Theek `ms` par aaya jawab time par hai. Reader value ko jitni der rakhe, wo nahi ginta.
- Source `done: true` bole to khatam. Reject kare to wahi error reader tak jaane do.
- Agar **tum** source ke khatam hone se pehle rukte ho (khamoshi, ya reader jaldi chala gaya), to `source.return()` theek ek baar call karo. Source khud khatam hua ho (done ya error) to call mat karo.
- Sirf `clock.setTimeout(f, delay)` aur `clock.clearTimeout(id)` use karo. Value dete waqt ya khatam hote waqt tumhara koi timer bacha na rahe.

Function ke aas paas ka program kai streams padhta hai, sabko saath chalata hai aur har reader ne kya dekha wo print karta hai.
