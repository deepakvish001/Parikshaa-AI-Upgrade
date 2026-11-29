Radio Gupshup in Lucknow plays a playlist of `n` songs. The playlist is written as song numbers in slots, from the first slot to the last. Every hour, DJ Farhan takes the song in the last slot and moves it to the first slot. Every other song moves one slot later.

**Print the playlist as it will look after `k` hours.**

`k` can be very big, much bigger than `n`, so moving the songs hour by hour is too slow. After `n` hours every song has had its turn at the front and the playlist is back to where it started.

Write the function `rotateRight(a, k)`. It gets the array `a` of song numbers and the number of hours `k`, and returns a **new array** with the playlist after `k` hours. Do not change `a`. The program around it reads the input and prints the array your function returns, on one line with single spaces.

If `k` is 0, the playlist does not change. The same song can be in the playlist more than once; it moves like any other song.
