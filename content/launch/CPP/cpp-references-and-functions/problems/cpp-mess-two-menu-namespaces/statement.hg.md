Namespaces `north` aur `south` likho, aur `north` ke andar namespace `night`: mess ke teen counters, sabke billing function ka naam `serve`.

- `north::serve(plates)`: har plate `40`, par order ki har chauthi plate free.
- `south::serve(plates)`: har plate `30`, plus har order par ek baar tray ke `15`. `0` plates ka order `0`.
- `north::night::serve(plates)`: har plate `45`, koi free nahi.

Har `serve` bill lautata hai aur apne counter ke total mein jodta hai: `north` aur `north::night` ke liye `north::total`, `south` ke liye `south::total`. Dono totals `0` se shuru.

Padhne aur print karne wala program likha hua hai.
