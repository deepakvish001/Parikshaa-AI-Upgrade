Design a queue that always plays the most requested song, and on a tie the one requested most recently.

Each request waits until it is played. A song can have many waiting requests.

- `request(song)`: add one request for the song. Return how many requests are waiting for this song now.
- `playNext()`: play the song with the **most waiting requests**. If several songs have the most, play the one among them whose **latest waiting request** arrived last. Playing uses up **only that one latest request** of the song. Return the song's number, or `-1` if nothing is waiting.

**Write the class `SongQueue`** with the constructor `SongQueue()` and these two methods, each in O(1) average time. In Python and C the method `playNext` is named `play_next` (C also: `queue_new`).
