Dibbe ek row me hain, har ek ka code hai. Har sale left se position `p` batati hai, aur wo dibba nikal jaata hai; uske right wale ek jagah left khisak jaate hain. Positions **tray par abhi bache** dibbon ko `1` se ginti hain. **Har tray ke liye saari sales ke baad bache codes left se right print karo, ya kuch na bache to `EMPTY`.**

Row ko singly linked list rakho jiska head sabse left wala dibba ho. `deleteAt(head, p)` function likho (Python aur C me: `delete_at`) jo position `p` ka node hataaye aur **hataane ke baad list ka head lautaaye**. Sales ek ke baad ek lagao.

Asli nodes bana sakte ho, ya arrays me rakho (array pool): node `i` input ka `i`-wa dibba hai, `nxt[i]` uska agla node, aur node `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Position `1` bechne se head hat-ta hai, yaani head badalta hai. Head ke aage ek **dummy** node rakhne se position `1` baaki positions jaisi ho jaati hai.
