**Wo sabse bada score `X` nikalo jiske liye gaon `1` se gaon `n` tak ka koi sabse chhota route accha ho.** Agar gaon n tak pahunch nahi sakte, to jawab `-1` hai.

- Sadkon par dono taraf chal sakte hain. Har sadak ki ek lambai aur ek **view score** hai.
- **Sabse chhota route** matlab sabse kam kul lambai wala. Aise kai ho sakte hain.
- Route **score `X` ke liye accha** hai agar **uski kam se kam aadhi sadkon** ka view score `X` ya zyada ho.
- Aadha sadkon ki ginti se gina jaata hai, lambai se nahi: 5 sadkon wale route ko kam se kam 3 aisi sadkein chahiye, 4 wale ko kam se kam 2.

Function `bestView(n, roads)` likho (Python aur C me: `best_view`) jo ye score lautaye. Har road `u, v, len, view` hai.
