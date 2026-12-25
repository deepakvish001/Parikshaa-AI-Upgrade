`n` boats wait in a harbour with fish on board. The main crane unloads **one boat at a time**, in any order you choose, starting at minute `0` with no breaks. Boat `i` needs `t[i]` minutes on it. Until its unloading is finished, boat `i` loses `w[i]` rupees of fish value every minute.

There is also a small crane at the side pier. You may send **at most one** boat there at minute `0`. That crane is slower: it finishes the boat at minute `t[i] + d`, where `t[i]` is that boat's own time. It works at the same time as the main crane, and the boat sent there never uses the main crane.

**Find the smallest possible total loss** of all boats.

Write the function `leastLoss(d, t, w)` (in Python and C: `least_loss`) that returns it.
