Travel desk ka helper steps mein kaam karta hai. Har step mein model **ab tak ki poori baatcheet padhta hai**, ek jawab likhta hai, aur ek tool chalta hai. Phir jawab aur tool ka result baatcheet mein jud jaate hain.

Step 1 se pehle baatcheet mein `start` tokens hain (niyam aur tools ki list). Step $k$ mein model $o_k$ tokens likhta hai aur tool $r_k$ tokens deta hai. Isliye step $k$ itna padhta hai

$$c_k = \text{start} + \sum_{j<k} (o_j + r_j)$$

Iska ek hissa pichhle step mein padha ja chuka hai, aur provider use **cache** mein rakhta hai, par sirf shuru se gine `block` tokens ke poore blocks mein. Step $k \ge 2$ mein cached tokens `block` ka wo sabse bada multiple hain jo $c_{k-1}$ se zyada na ho. Step 1 mein kuch cached nahi hai.

Teen daam hain, das lakh tokens ke rupaye mein: `p_in` un padhe gaye tokens ka jo cached nahi, `p_cache` cached tokens ka, `p_out` likhe gaye tokens ka. Step ka bill teeno hisson ka jod hai. Tool ke result ka apne step mein koi kharch nahi.

**`desk_bill(start, block, prices, out, res, tool, tools)` likho.** `prices` hai `(p_in, p_cache, p_out)`; `out`, `res` aur `tool` lambai `n` ke integer arrays hain; `tool[k]` us step mein chale tool ka number hai, 0 se `tools - 1` tak. Do float arrays return karo: har step ka bill, aur har tool ka bill, jo un steps ka jod hai jinme wo chala. Jo tool kabhi nahi chala, uska 0. Inputs ko mat badalna.
