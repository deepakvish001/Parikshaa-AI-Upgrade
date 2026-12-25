Ek baraat gaon `1` se gaon `n` jaati hai. Sadkon par dono taraf chal sakte hain. Har sadak ki ek lambai aur ek **view score** hai.

Bade-boodhe bas ek baat par sehmat hain: baraat ko **koi sabse chhota route** (sabse kam kul lambai) lena hai. Aise kai routes ho sakte hain.

Route ko **score `X` ke liye accha** kehte hain agar **uski kam se kam aadhi sadkon** ka view score `X` ya zyada ho. Aadha sadkon ki ginti se gina jaata hai, lambai se nahi: 5 sadkon wale route ko kam se kam 3 aisi sadkein chahiye, 4 wale ko kam se kam 2.

**Wo sabse bada `X` nikalo jiske liye koi sabse chhota route accha ho.** Agar gaon n tak pahunch nahi sakte, to jawab `-1` hai.

Function `bestView(n, roads)` likho (Python aur C me: `best_view`) jo ye score lautaye. Har road `u, v, len, view` hai.
