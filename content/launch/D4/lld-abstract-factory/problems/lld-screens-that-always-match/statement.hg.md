**`LightTheme`, `DarkTheme` aur `Screen` classes likho**, taaki ek screen ke buttons aur menus hamesha ek hi theme ke hon.

Teen interfaces diye hue hain:

- `Button`: `press()` aur `draw()`. Ek press button ko on karta hai, agla press use off karta hai. Naya button off hota hai.
- `Menu`: `add(item)` aur `draw()`. Items jodne ke kram mein rehte hain.
- `Theme`: `makeButton(label)` aur `makeMenu()`. Har call ek **naya** widget return karta hai.

Button `save` aur `cut`, `copy` wale menu ke liye `draw()` ye return karta hai:

- `LightTheme()`: button off `[save]`, on `[save*]`; menu `[cut|copy]`, khaali menu `[]`.
- `DarkTheme()`: button off `#save#`, on `##save##`; menu `#cut#copy#`, khaali menu `#`.

`Screen(theme)` khaali shuru hoti hai:

- `addButton(label)` aur `addMenu()` screen ke end mein naya widget lagate hain. **Screen har widget apne theme se theek ek baar maangti hai, jab widget joda jaata hai.**
- `addItem(item)` sabse baad mein jode gaye menu mein item daalta hai. Ye true return karta hai, ya false jab screen par koi menu nahi hai.
- `press(label)` is label wale **pehle** jode gaye button ko dabata hai. Ye true return karta hai, ya false jab aisa button nahi hai.
- `show()` saare `draw()` texts ki list return karta hai, jodne ke kram mein.

Kai screens ek saath khuli ho sakti hain, aur wo ek hi theme object share kar sakti hain. Program ke paas apna ek theme bhi hai, `PaperTheme`, aur wo use tumhari `Screen` ko deta hai.

Tumhare themes jo button aur menu classes banate hain wo bhi tum likhoge; unke naam tumhari marzi ke. Python mein methods ke naam `make_button`, `make_menu`, `add_button`, `add_menu` aur `add_item` hain.
