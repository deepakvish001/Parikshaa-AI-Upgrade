Ek stock broker ke client ne phone se ek order bheja, reference `AM-17`. Wo kehta hai ki broker ke yahan koi nahi bata pa raha ki uska kya hua. App ki team ko `AM-17` sirf shuru ki lines mein milta hai. Uske baad nishaan khatam, kyunki **har system order ko apna number deta hai**:

`09:15:02.114 gateway ref=AM-17 order=8841 session=S3 msg=order accepted`
`09:15:02.160 risk order=8841 rule=12 msg=checked`
`09:15:02.300 link order=8841 exch=50077 msg=sent to exchange`
`09:15:02.900 link exch=50077 msg=refused by exchange`

Ek line mein hai: time, system ka naam, kuch fields `name=value` jinke andar space nahi, aur ant mein `msg=` jiske baad line ke ant tak free text. Har line mein `msg` hai, par uska text khaali ho sakta hai. Usse pehle ke hisse ek space se alag hain.

Teen fields IDs hain: `ref`, `order` aur `exch`. Baaki saare fields, jaise `session`, kai orders ke saajhe hain aur madad nahi karte. Free text ke andar ki IDs bhi nahi gintin.

**`follow_order(lines, ref)` likho.** Client ke reference ka kya-kya hai?

- `order` number uska hai agar kisi line mein ye `ref` aur ye `order` dono hain. Kai ho sakte hain: app dobara bhejta hai, aur gateway naya number deta hai.
- `exch` number uska hai agar kisi line mein ye `exch` aur koi aisa `order` number dono hain jo uska hai.
- Line uski hai agar uska `ref`, uska `order` ya uska `exch` uska hai.

Systems file mein thodi-thodi der se likhte hain. Isliye do IDs ko jodne wali line nayi ID wali doosri lines ke **baad** bhi ho sakti hai. Ek hi number ek client ka `order` aur doosre ka `exch` ho sakta hai; inka aapas mein koi lena-dena nahi.

`{"lines": [...], "system": ..., "last": ...}` return karo: jo lines uski hain unke numbers (file ki pehli line 1 hai), aur unmein se aakhri ka system aur free text. Agar koi line uski nahi, to `lines` khaali hai aur baaki dono `None`.
