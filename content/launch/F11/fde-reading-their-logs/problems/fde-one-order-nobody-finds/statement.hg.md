Ek client ke order ki har log line dhoondo, jabki har system order ko apna alag number deta hai.

Ek stock broker ka client poochhta hai ki uske order `AM-17` ka kya hua. Broker ko ye reference sirf shuru ki lines mein milta hai:

`09:15:02.114 gateway ref=AM-17 order=8841 session=S3 msg=order accepted`
`09:15:02.160 risk order=8841 rule=12 msg=checked`
`09:15:02.300 link order=8841 exch=50077 msg=sent to exchange`
`09:15:02.900 link exch=50077 msg=refused by exchange`

Line mein time, system, kuch fields `name=value` jinke andar space nahi, aur aakhir mein `msg=` ke baad line ke ant tak free text hai, jo khaali ho sakta hai. Usse pehle ke hisse ek space se alag hain.

**`follow_order(lines, ref)` likho.** Sirf `ref`, `order` aur `exch` IDs hain. Baaki fields, jaise `session`, kai orders ke saajhe hain. Free text ki IDs nahi gintin.

1. `order` number reference ka hai agar kisi line mein ye `ref` aur ye `order` dono hain. Kai ho sakte hain.
2. `exch` number uska hai agar kisi line mein wo aur koi uska `order` number dono hain.
3. Line uski hai agar uska `ref`, `order` ya `exch` uska hai.
4. Do IDs ko jodne wali line nayi ID wali doosri lines ke **baad** bhi ho sakti hai.
5. Ek client ka `order` aur doosre ka `exch` ek hi number ho sakta hai; inka aapas mein koi lena-dena nahi.

`{"lines": [...], "system": ..., "last": ...}` **return karo**: uski lines ke numbers (file ki pehli line 1 hai), aur unmein se aakhri ka system aur free text. Koi line uski na ho to `lines` khaali hai aur baaki dono `None`.
