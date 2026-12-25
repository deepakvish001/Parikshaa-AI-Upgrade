A bus depot sends delay alerts. Each subscriber uses one kind of channel.

**Write the abstract class `Channel`, its subclasses and `unique_ptr<Channel> makeChannel(const string& kind, const string& name)`.** `Channel` has one pure virtual function, `bool send(const string& msg, string& line)`. It returns `true` and fills `line` when something is delivered, else it returns `false`.

- kind `sms`: the line is `SMS name: text`, where `text` is the first 12 characters of the message (all of it if shorter).
- kind `app`: the line is `APP name #k: msg`, where `k` counts the alerts **this subscriber** has received, from 1.
- kind `speaker`: it speaks only if the message **starts** with `!`. The line is `SPEAKER name: MSG`, the message without that first `!`, with small letters made capital.

The program keeps the channels in a vector and calls `send` through the base class.
