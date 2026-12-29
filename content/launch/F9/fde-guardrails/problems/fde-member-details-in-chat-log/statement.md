Hide every email, phone number and PAN in a chat message, and leave everything else exactly as it is.

A health insurance company keeps its chats in a log that an outside team reads. A stranger called a member with a phone number from that log. Now each message is cleaned **before** it is stored.

**Write `hide_details(text)`.** Letters here are only `A-Z` and `a-z`, digits only `0-9`.

1. **Email.** One or more letters, digits or `.` `_` `+` `-`, then `@`, then two or more parts joined by single dots. A part is made of letters, digits and `-`. Take it as long as it can be. It becomes `[email]`. Look for emails **first**: `9876543210@post.in` is one email, not a phone. A payment ID such as `meera@okpay` has no dot after the `@`, so it is not an email.
2. **Phone.** Ten digits, the first one `6`, `7`, `8` or `9`, perhaps with one space or one `-` after the fifth. In front there may be `+91`, with or without one space or `-` after it; it is hidden too. **No digit** may stand directly before or after the whole thing: a claim number of 14 digits is not a phone. It becomes `[phone ..210]` with its last three digits, so that the desk can still find the member.
3. **PAN** (the tax card's number). Five letters, four digits, one letter, small or capital, with **no letter and no digit** directly before or after. It becomes `[PAN]`.

**Return the text with these details hidden.**
