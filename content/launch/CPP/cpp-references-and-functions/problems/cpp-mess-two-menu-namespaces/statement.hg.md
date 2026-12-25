Hostel mess mein ek north counter hai aur ek south counter. Dono ka bill `serve` naam ka function banata hai, aur dono counters `total` naam ka number rakhte hain, yaani ab tak jama hua paisa.

**Namespaces `north` aur `south` likho, aur `north` ke andar namespace `night`.**

- `north::serve(plates)`: har plate `40` ki hai, par order ki har chauthi plate free hai.
- `south::serve(plates)`: har plate `30` ki hai, aur tray ke `15` har order par ek baar. `0` plates ke order ka bill `0` hai.
- `north::night::serve(plates)`: north counter ki late khidki. Har plate `45` ki hai, aur koi plate free nahi.

Har `serve` bill return karta hai aur use apne counter ke total mein jodta hai: `north` aur `north::night` ke liye `north::total`, `south` ke liye `south::total`. Dono totals `0` se shuru hote hain.

Orders padhne aur print karne wala program likha hua hai.
