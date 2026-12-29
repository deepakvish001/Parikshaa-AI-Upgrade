Steps me kaam karne wale agent ke har step ka bill aur har tool ka bill nikaalo.

Har step me model **ab tak ki poori baat-cheet padhta hai**, jawab likhta hai, aur ek tool chalta hai. Phir jawab aur tool ka result baat-cheet me judte hain. Step 1 se pehle baat-cheet me `start` tokens hain (rules aur tool list). Step $k$ me model $o_k$ tokens likhta hai aur tool $r_k$ tokens wapas deta hai. To step $k$ padhta hai

$$c_k = \text{start} + \sum_{j<k} (o_j + r_j)$$

Iska kuch hissa pichhle step me padha ja chuka hai, aur provider use **cache** me rakhta hai, par sirf shuru se gine `block` tokens ke poore blocks me. Step $k \ge 2$ me cached tokens `block` ka wo sabse bada multiple hain jo $c_{k-1}$ se zyada nahi. Step 1 me kuch cached nahi.

Teen daam hain, das lakh (one million) tokens ke rupees me: `p_in` uncached padhe tokens ke liye, `p_cache` cached ke liye, `p_out` likhe tokens ke liye. Step ka bill teeno ka sum hai. Tool ke result ka apne step me koi paisa nahi.

**`desk_bill(start, block, prices, out, res, tool, tools)` likho.** `prices` `(p_in, p_cache, p_out)` hai; `out`, `res` aur `tool` `n` length ke integer arrays; `tool[k]` us step me chale tool ka number hai, 0 se `tools - 1`. **Do float arrays return karo:** har step ka bill, aur har tool ka bill, jo un steps ka sum hai jahan wo chala. Kabhi na chale tool ka 0. Inputs ko mat badalna.
