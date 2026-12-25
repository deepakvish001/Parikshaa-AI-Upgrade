Pyaaz ke `n` crate ek gol ghere me rakhe hain, number `0` se `n - 1`; crate `n - 1` ke baad crate `0` aata hai. Weighbridge ke munshi ne `k` padosi crate ke har group ko tola: `b[i]` ghere me chalte hue crate `i, i+1, ..., i+k-1` ka total hai. Akele crate ka wazan kabhi nahi likha gaya.

Har crate ka wazan poore kilo me hai, `0` ya zyada.

**Aise wazan batao jo theek yahi `n` total dein aur sabse bhaari crate jitna ho sake halka rahe.** Wo sabse bhaari wazan aur phir saare wazan print karo. Agar koi wazan in totals me fit nahi hote to sirf `-1` lautao. Koi bhi sahi list chalegi.

Function `rebuildRing(n, k, b)` likho (Python aur C me: `rebuild_ring`) jo sabse bhaari wazan aur uske baad `n` wazan lautaye.
