Bhola bhaiya Itarsi Junction ke platform 2 par chai ki tapri chalaate hain. Jab waqt milta hai wo glasson me chai daalte hain aur bhare glass ek tray par rakhte hain. Chai tabhi achhi hai jab tak **garam** hai: minute `g` par daala glass minute `t` par tab tak garam hai jab `t − g ≤ h`. Theek `h` minute purana glass abhi bhi garam hai.

Kam se kam barbaadi ke liye Bhola har customer ko **tray par sabse purana glass deta hai jo abhi bhi garam hai**. Thande ho chuke glass phenk diye jaate hain. Agar tray par koi glass garam nahi, to customer ko kuch nahi milta.

Tumhe din `n` events ke roop me milta hai, jis kram me wo hote hain. Unke minute kabhi kam nahi hote, aur ek hi minute ke events list me apna kram rakhte hain:

- `G t`: minute `t` par ek naya glass daala jaata hai aur tray par rakha jaata hai.
- `C t`: minute `t` par ek customer aata hai.

**Har customer ke liye wo minute print karo jab uska glass daala gaya tha, ya `-1` agar use kuch nahi milta.**

Example ke liye, `h = 5` ke saath: glass minute 1, 2 aur 3 par daale jaate hain. Minute 4 wale customer ko minute 1 ka glass milta hai. Minute 8 wale customer ko minute 2 ka glass thanda milta hai (6 minute purana), to wo phenk diya jaata hai, aur use minute 3 ka glass milta hai, jo theek 5 minute purana hai aur abhi bhi garam hai.

Do functions likho: `glassReady(t)` aur `serveCustomer(t)` (Python aur C me: `glass_ready`, `serve_customer`); `serveCustomer` beche gaye glass ka minute lautata hai, ya `-1`. Ek customer Bhola se bahut saare glass phinkwa sakta hai, par saari calls milkar `O(n)` time me chalni chahiye.
